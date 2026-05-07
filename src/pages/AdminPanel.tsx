

import { useState, useEffect, useCallback } from "react";
import { companyService } from "@/services/companyService";
import { userService } from "@/services/userService";
import {
  Building2, Users2, Plus, Trash2, Search, MapPin, ShieldCheck,
  Edit2, CheckCircle, AlertCircle, Mail, Phone,
  TrendingUp, UserPlus, UserCog, GraduationCap, Crown,
  RefreshCw, BarChart3, Award, PieChart, Activity, X, Save,
  ChevronRight, Eye, Zap, Layers
} from "lucide-react";

// ─── TOAST NOTIFICATIONS (CORRIGÉ) ────────────────────────────────────────────
let _setToasts = null;
const _tlist = [];

function pushToast(type, message) {
  const id = Date.now();
  _tlist.push({ id, type, message });
  _setToasts?.([..._tlist]);
  setTimeout(() => {
    const i = _tlist.findIndex((t) => t.id === id);
    if (i > -1) { _tlist.splice(i, 1); _setToasts?.([..._tlist]); }
  }, 3500);
}

const toast = {
  success: (m) => pushToast("success", m),
  error: (m) => pushToast("error", m),
  info: (m) => pushToast("info", m),
  warning: (m) => pushToast("warning", m),
};

function Toasts() {
  const [list, setList] = useState([]);
  useEffect(() => { _setToasts = setList; return () => { _setToasts = null; }; }, []);
  if (!list.length) return null;
  
  const styles = {
    success: { background: "linear-gradient(135deg,#059669,#10b981)" },
    error: { background: "linear-gradient(135deg,#dc2626,#ef4444)" },
    info: { background: "linear-gradient(135deg,#3b82f6,#2563eb)" },
    warning: { background: "linear-gradient(135deg,#d97706,#f59e0b)" },
  };
  
  return (
    <div style={{ position:"fixed", top:24, right:24, zIndex:9999, display:"flex", flexDirection:"column", gap:10 }}>
      {list.map((t) => (
        <div key={t.id} style={{ 
          display:"flex", alignItems:"center", gap:10, padding:"13px 18px", borderRadius:13, 
          fontSize:13, fontWeight:600, color:"#fff", background:styles[t.type]?.background || styles.info.background,
          boxShadow:"0 8px 32px rgba(0,0,0,.5)", minWidth:260, animation:"toastIn .3s cubic-bezier(.34,1.56,.64,1)"
        }}>
          {t.type === "success" && <CheckCircle size={15}/>}
          {t.type === "error" && <AlertCircle size={15}/>}
          {t.type === "info" && <Zap size={15}/>}
          {t.type === "warning" && <AlertCircle size={15}/>}
          {t.message}
        </div>
      ))}
    </div>
  );
}

// ─── HELPER ──────────────────────────────────────────────────────────────────
const avatarUrl = (name) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6366f1&color=fff&bold=true&size=128`;
const initials = (first = "", last = "") =>
  `${first?.[0] || ""}${last?.[0] || ""}`.toUpperCase();

// ─── MODAL COMPONENT ─────────────────────────────────────────────────────────
function Modal({ open, onClose, title, icon, accent = "linear-gradient(135deg,#6366f1,#8b5cf6)", children, footer }) {
  if (!open) return null;
  return (
    <div 
      onClick={(e) => e.target === e.currentTarget && onClose()} 
      style={{ position:"fixed", inset:0, background:"rgba(0,0,8,.88)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", padding:20, backdropFilter:"blur(8px)", animation:"fadeIn .18s ease" }}
    >
      <div style={{ background:"#09091a", border:"1px solid rgba(255,255,255,.09)", borderRadius:22, width:"100%", maxWidth:540, maxHeight:"90vh", overflowY:"auto", animation:"scaleIn .22s cubic-bezier(.34,1.56,.64,1)" }}>
        <div style={{ padding:"22px 24px 18px", borderBottom:"1px solid rgba(255,255,255,.06)", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", alignItems:"center", gap:13 }}>
            <div style={{ width:42, height:42, borderRadius:12, background:accent, display:"flex", alignItems:"center", justifyContent:"center" }}>{icon}</div>
            <h3 style={{ margin:0, fontSize:16, fontWeight:800, color:"#f1f5f9", fontFamily:"'Outfit',sans-serif" }}>{title}</h3>
          </div>
          <button onClick={onClose} style={{ width:30, height:30, borderRadius:8, border:"1px solid rgba(255,255,255,.08)", background:"rgba(255,255,255,.04)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#64748b" }}>
            <X size={14}/>
          </button>
        </div>
        <div style={{ padding:"20px 24px 0" }}>{children}</div>
        {footer && <div style={{ padding:"18px 24px", borderTop:"1px solid rgba(255,255,255,.06)", display:"flex", justifyContent:"flex-end", gap:10, marginTop:18 }}>{footer}</div>}
      </div>
    </div>
  );
}

// ─── FORM FIELDS ─────────────────────────────────────────────────────────────
const Field = ({ label, children, span2 }) => (
  <div style={{ display:"flex", flexDirection:"column", gap:5, ...(span2 ? { gridColumn:"span 2" } : {}) }}>
    <label style={{ fontSize:10, fontWeight:700, color:"#64748b", textTransform:"uppercase", letterSpacing:".07em" }}>{label}</label>
    {children}
  </div>
);

const inputStyle = { 
  background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.09)", borderRadius:10, 
  color:"#e2e8f0", fontSize:13, padding:"0 13px", height:40, width:"100%", outline:"none", 
  fontFamily:"inherit", boxSizing:"border-box" 
};

const Inp = (props) => <input style={inputStyle} onFocus={(e) => (e.target.style.borderColor = "#6366f1")} onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,.09)")} {...props} />;
const Sel = ({ children, ...props }) => <select style={{ ...inputStyle, cursor:"pointer" }} {...props}>{children}</select>;
const Tex = (props) => <textarea style={{ ...inputStyle, height:"auto", padding:"10px 13px", resize:"none" }} onFocus={(e) => (e.target.style.borderColor = "#6366f1")} onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,.09)")} {...props} />;

const Btn = ({ children, onClick, variant = "primary", disabled, style }) => {
  const variants = {
    primary: { background:"linear-gradient(135deg,#6366f1,#8b5cf6)", color:"#fff", border:"none", boxShadow:"0 4px 16px rgba(99,102,241,.4)" },
    success: { background:"linear-gradient(135deg,#059669,#10b981)", color:"#fff", border:"none", boxShadow:"0 4px 14px rgba(16,185,129,.35)" },
    ghost: { background:"rgba(255,255,255,.04)", color:"#94a3b8", border:"1px solid rgba(255,255,255,.08)" },
    danger: { background:"linear-gradient(135deg,#dc2626,#ef4444)", color:"#fff", border:"none" },
  };
  return (
    <button disabled={disabled} onClick={onClick} style={{ 
      display:"inline-flex", alignItems:"center", gap:7, height:40, padding:"0 20px", borderRadius:10, 
      fontSize:13, fontWeight:700, cursor:disabled ? "not-allowed" : "pointer", fontFamily:"inherit", 
      opacity:disabled ? 0.5 : 1, transition:"all .2s", ...variants[variant], ...style 
    }}>
      {children}
    </button>
  );
};

// ─── BADGES ──────────────────────────────────────────────────────────────────
const ROLES = {
  ROLE_SUPER_ADMIN: { label:"Super Admin", bg:"rgba(167,139,250,.15)", color:"#c084fc", border:"rgba(167,139,250,.3)", icon:<Crown size={10}/> },
  ROLE_ADMIN: { label:"Admin", bg:"rgba(99,102,241,.15)", color:"#818cf8", border:"rgba(99,102,241,.3)", icon:<ShieldCheck size={10}/> },
  ROLE_TRAINER: { label:"Trainer", bg:"rgba(16,185,129,.15)", color:"#34d399", border:"rgba(16,185,129,.3)", icon:<GraduationCap size={10}/> },
  ROLE_USER: { label:"User", bg:"rgba(148,163,184,.08)", color:"#94a3b8", border:"rgba(148,163,184,.18)", icon:<UserCog size={10}/> },
};

const RoleBadge = ({ role }) => {
  const r = ROLES[role] || ROLES.ROLE_USER;
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:5, padding:"3px 9px", borderRadius:7, fontSize:11, fontWeight:700, background:r.bg, color:r.color, border:`1px solid ${r.border}` }}>
      {r.icon}{r.label}
    </span>
  );
};

const StatusBadge = ({ status }) => (
  status === "Active" 
    ? <span style={{ display:"inline-flex", alignItems:"center", gap:5, padding:"3px 9px", borderRadius:7, fontSize:11, fontWeight:700, background:"rgba(16,185,129,.12)", color:"#34d399", border:"1px solid rgba(16,185,129,.25)" }}><CheckCircle size={10}/>Active</span>
    : <span style={{ display:"inline-flex", alignItems:"center", gap:5, padding:"3px 9px", borderRadius:7, fontSize:11, fontWeight:700, background:"rgba(239,68,68,.1)", color:"#f87171", border:"1px solid rgba(239,68,68,.2)" }}><AlertCircle size={10}/>Inactive</span>
);

// ─── STAT CARD ───────────────────────────────────────────────────────────────
const StatCard = ({ label, value, icon, rgb, sub, delay = 0 }) => (
  <div style={{ background:`rgba(${rgb},.08)`, border:`1px solid rgba(${rgb},.14)`, borderRadius:18, padding:"20px 22px", position:"relative", overflow:"hidden", animation:`slideUp .5s ${delay}s both` }}>
    <div style={{ position:"absolute", top:-20, right:-20, width:80, height:80, borderRadius:"50%", background:`radial-gradient(circle,rgba(${rgb},.22),transparent 70%)`, pointerEvents:"none" }}/>
    <div style={{ width:36, height:36, borderRadius:10, background:`rgba(${rgb},.2)`, display:"flex", alignItems:"center", justifyContent:"center", color:`rgb(${rgb})`, marginBottom:14 }}>{icon}</div>
    <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:34, fontWeight:900, margin:"0 0 2px", color:`rgb(${rgb})`, lineHeight:1 }}>{value}</p>
    <p style={{ fontSize:10, fontWeight:700, color:"#64748b", textTransform:"uppercase", letterSpacing:".06em", margin:"0 0 3px" }}>{label}</p>
    {sub && <p style={{ fontSize:11, color:"#475569", margin:0 }}>{sub}</p>}
  </div>
);

// ─── NAV ITEM ────────────────────────────────────────────────────────────────
const NavItem = ({ id, active, onClick, icon, label, count }) => (
  <button onClick={() => onClick(id)} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 12px", borderRadius:11, border:"none", cursor:"pointer", fontFamily:"inherit", fontSize:13, fontWeight:600, transition:"all .18s", background:active ? "rgba(99,102,241,.15)" : "transparent", color:active ? "#a5b4fc" : "#64748b", width:"100%", position:"relative" }}>
    <span style={{ color:active ? "#818cf8" : "#475569", flexShrink:0 }}>{icon}</span>
    {label}
    {count !== undefined && <span style={{ marginLeft:"auto", fontSize:10, fontWeight:800, background:active ? "rgba(99,102,241,.3)" : "rgba(255,255,255,.05)", color:active ? "#a5b4fc" : "#475569", padding:"2px 7px", borderRadius:6 }}>{count}</span>}
    {active && <div style={{ position:"absolute", left:0, top:"50%", transform:"translateY(-50%)", width:3, height:20, background:"linear-gradient(to bottom,#6366f1,#8b5cf6)", borderRadius:"0 3px 3px 0" }}/>}
  </button>
);

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════
export default function SuperAdminDashboard() {
  const [companies, setCompanies] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [tab, setTab] = useState("overview");
  const [search, setSearch] = useState("");

  const [dlg, setDlg] = useState({ createCompany: false, editCompany: false, createUser: false, editUser: false, viewCompany: false });
  const openDlg = (k) => setDlg((d) => ({ ...d, [k]: true }));
  const closeDlg = (k) => setDlg((d) => ({ ...d, [k]: false }));

  const blankCo = { companyName: "", companyEmail: "", companyAddress: "", companyDescription: "", companyFax: "", statue: "Active", companyLogo: "" };
  const blankUser = { firstName: "", lastName: "", email: "", phone: "", password: "", role: "ROLE_USER", companyId: "" };
  const [cForm, setCForm] = useState(blankCo);
  const [eCompany, setECompany] = useState(null);
  const [eUser, setEUser] = useState(null);
  const [uForm, setUForm] = useState(blankUser);
  const [viewCo, setViewCo] = useState(null);
  const [viewTrainers, setViewTrainers] = useState([]);

  // ── FETCH USING YOUR REAL SERVICES ────────────────────────────────────────
  const fetchAll = useCallback(async (silent = false) => {
    silent ? setRefreshing(true) : setLoading(true);
    try {
      const [companiesData, usersData] = await Promise.all([
        companyService.getAllCompanies(),
        userService.getAllUsers(),
      ]);
      setCompanies(Array.isArray(companiesData) ? companiesData : []);
      setUsers(Array.isArray(usersData) ? usersData : []);
      toast.success(`Loaded ${companiesData?.length || 0} companies and ${usersData?.length || 0} users`);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
      toast.error("Failed to load data — check CORS and backend connection");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  // ── Computed from real data ───────────────────────────────────────────────
  const trainers = users.filter((u) => u.role === "ROLE_TRAINER");
  const admins = users.filter((u) => u.role === "ROLE_ADMIN");
  const superAdmins = users.filter((u) => u.role === "ROLE_SUPER_ADMIN");
  const regularUsers = users.filter((u) => u.role === "ROLE_USER");
  const activeCos = companies.filter((c) => c.statue === "Active");
  const activeRate = companies.length > 0 ? Math.round((activeCos.length / companies.length) * 100) : 0;

  const enriched = companies
    .map((c) => ({
      ...c,
      memberCount: users.filter((u) => u.companyId === c.id || u.companyName === c.companyName).length,
      trainerCount: users.filter((u) => (u.companyId === c.id || u.companyName === c.companyName) && u.role === "ROLE_TRAINER").length,
    }))
    .sort((a, b) => b.memberCount - a.memberCount);

  // ── ACTION HANDLERS ───────────────────────────────────────────────────────
  const handleCreateCompany = async () => {
    if (!cForm.companyName.trim() || !cForm.companyEmail.trim()) {
      toast.error("Name and email required");
      return;
    }
    try {
      await companyService.createCompany(cForm);
      toast.success(`"${cForm.companyName}" created!`);
      closeDlg("createCompany");
      setCForm(blankCo);
      fetchAll(true);
    } catch (err) {
      toast.error(err?.response?.data?.error || "Failed to create company");
    }
  };

  const handleUpdateCompany = async () => {
    if (!eCompany) return;
    try {
      await companyService.updateCompany(eCompany.id, eCompany);
      toast.success("Company updated!");
      closeDlg("editCompany");
      fetchAll(true);
    } catch (err) {
      toast.error(err?.response?.data?.error || "Failed to update");
    }
  };

  const handleDeleteCompany = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? Cannot be undone.`)) return;
    try {
      await companyService.deleteCompany(id);
      toast.success("Deleted");
      fetchAll(true);
    } catch (err) {
      toast.error(err?.response?.data?.error || "Failed to delete");
    }
  };

  const handleDeleteUser = async (id, name) => {
    if (!window.confirm(`Delete user "${name}"?`)) return;
    try {
      await userService.deleteUser(id);
      toast.success("User deleted");
      fetchAll(true);
    } catch (err) {
      toast.error(err?.response?.data?.error || "Failed to delete");
    }
  };

  const handleUpdateUser = async () => {
    if (!eUser) return;
    try {
      await userService.updateUser(eUser.id, eUser);
      toast.success("User updated!");
      closeDlg("editUser");
      fetchAll(true);
    } catch (err) {
      toast.error(err?.response?.data?.error || "Failed to update");
    }
  };

  const handleCreateUser = async () => {
    if (!uForm.firstName || !uForm.email || !uForm.password) {
      toast.error("First name, email and password required");
      return;
    }
    try {
      await userService.createUser(uForm);
      toast.success("User created!");
      closeDlg("createUser");
      setUForm(blankUser);
      fetchAll(true);
    } catch (err) {
      toast.error(err?.response?.data?.error || "Failed to create user");
    }
  };

  const openViewCompany = async (company) => {
    setViewCo(company);
    setViewTrainers([]);
    openDlg("viewCompany");
    try {
      const t = await companyService.getTrainersByCompany?.(company.id);
      setViewTrainers(Array.isArray(t) ? t : users.filter((u) => (u.companyId === company.id || u.companyName === company.companyName) && u.role === "ROLE_TRAINER"));
    } catch {
      setViewTrainers(users.filter((u) => (u.companyId === company.id || u.companyName === company.companyName) && u.role === "ROLE_TRAINER"));
    }
  };

  // ── Search filters ────────────────────────────────────────────────────────
  const q = search.toLowerCase();
  const filteredCos = enriched.filter((c) => (c.companyName + c.companyEmail + (c.companyAddress || "")).toLowerCase().includes(q));
  const filteredUsers = users.filter((u) => `${u.firstName} ${u.lastName} ${u.email}`.toLowerCase().includes(q));
  const filteredTrainers = trainers.filter((u) => `${u.firstName} ${u.lastName} ${u.email}`.toLowerCase().includes(q));

  // ── Loading ───────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", minHeight:"100vh", background:"#05050e", fontFamily:"'IBM Plex Sans',sans-serif" }}>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        <div style={{ textAlign:"center" }}>
          <div style={{ width:52, height:52, border:"3px solid rgba(99,102,241,.2)", borderTop:"3px solid #6366f1", borderRadius:"50%", animation:"spin .8s linear infinite", margin:"0 auto 18px" }}/>
          <p style={{ color:"#475569", fontSize:13 }}>Loading data from your database…</p>
          <p style={{ color:"#334155", fontSize:11 }}>Connecting to localhost:8080/api</p>
        </div>
      </div>
    );
  }

  // ── RENDER ────────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight:"100vh", background:"#05050e", color:"#e2e8f0", fontFamily:"'IBM Plex Sans',sans-serif" }}>
      <Toasts />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #0a0a1a; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 3px; }
        @keyframes slideUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideR { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(.93); } to { opacity: 1; transform: scale(1); } }
        @keyframes toastIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
        .tr:hover { background: rgba(99,102,241,.04) !important; }
        .co-card:hover { border-color: rgba(99,102,241,.35) !important; transform: translateY(-3px); box-shadow: 0 12px 40px rgba(0,0,0,.4) !important; }
      `}</style>

      {/* SIDEBAR */}
      <aside style={{ position:"fixed", left:0, top:0, bottom:0, width:218, background:"#07071a", borderRight:"1px solid rgba(255,255,255,.05)", display:"flex", flexDirection:"column", zIndex:200 }}>
        <div style={{ padding:"26px 20px 20px", borderBottom:"1px solid rgba(255,255,255,.05)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:11 }}>
            <div style={{ width:38, height:38, borderRadius:11, background:"linear-gradient(135deg,#6366f1,#8b5cf6)", display:"flex", alignItems:"center", justifyContent:"center" }}><Zap size={19} color="white"/></div>
            <div>
              <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:15, fontWeight:900, color:"#f1f5f9", margin:0 }}>AdminCore</p>
              <p style={{ fontSize:9, color:"#475569", margin:0, fontWeight:700, letterSpacing:".08em" }}>SUPER ADMIN PANEL</p>
            </div>
          </div>
        </div>
        <nav style={{ flex:1, padding:"14px 10px", display:"flex", flexDirection:"column", gap:3 }}>
          <NavItem id="overview" active={tab === "overview"} onClick={setTab} icon={<BarChart3 size={15}/>} label="Overview" />
          <NavItem id="companies" active={tab === "companies"} onClick={setTab} icon={<Building2 size={15}/>} label="Companies" count={companies.length} />
          <NavItem id="users" active={tab === "users"} onClick={setTab} icon={<Users2 size={15}/>} label="Users" count={users.length} />
          <NavItem id="trainers" active={tab === "trainers"} onClick={setTab} icon={<GraduationCap size={15}/>} label="Trainers" count={trainers.length} />
          <NavItem id="analytics" active={tab === "analytics"} onClick={setTab} icon={<Layers size={15}/>} label="Analytics" />
        </nav>
        <div style={{ padding:"14px 16px", borderTop:"1px solid rgba(255,255,255,.05)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:34, height:34, borderRadius:"50%", background:"linear-gradient(135deg,#6366f1,#8b5cf6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:800, color:"#fff", flexShrink:0 }}>SA</div>
            <div style={{ flex:1, minWidth:0 }}>
              <p style={{ fontSize:12, fontWeight:600, color:"#e2e8f0", margin:0 }}>Super Admin</p>
              <p style={{ fontSize:10, color:"#475569", margin:0 }}>port 8080</p>
            </div>
            <div style={{ width:8, height:8, borderRadius:"50%", background:"#10b981" }}/>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div style={{ marginLeft:218, minHeight:"100vh" }}>
        {/* Top bar */}
        <header style={{ position:"sticky", top:0, zIndex:100, background:"rgba(5,5,14,.92)", backdropFilter:"blur(20px)", borderBottom:"1px solid rgba(255,255,255,.05)", height:62, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 28px" }}>
          <h1 style={{ fontFamily:"'Outfit',sans-serif", fontSize:17, fontWeight:800, color:"#f1f5f9", margin:0 }}>
            {{ overview: "Dashboard Overview", companies: "Company Management", users: "User Management", trainers: "Trainer Directory", analytics: "Analytics" }[tab]}
          </h1>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            {["companies", "users", "trainers"].includes(tab) && (
              <div style={{ display:"flex", alignItems:"center", gap:8, background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.08)", borderRadius:10, padding:"0 13px", height:38, minWidth:220 }}>
                <Search size={13} style={{ color:"#475569", flexShrink:0 }}/>
                <input placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} style={{ flex:1, background:"transparent", border:"none", outline:"none", color:"#e2e8f0", fontSize:13, fontFamily:"inherit" }}/>
                {search && <button onClick={() => setSearch("")} style={{ background:"none", border:"none", cursor:"pointer", color:"#475569", padding:0, display:"flex" }}><X size={12}/></button>}
              </div>
            )}
            <button onClick={() => fetchAll(true)} style={{ width:38, height:38, borderRadius:10, border:"1px solid rgba(255,255,255,.08)", background:"rgba(255,255,255,.04)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:refreshing ? "#818cf8" : "#64748b" }}>
              <RefreshCw size={14} style={{ animation: refreshing ? "spin .8s linear infinite" : "none" }}/>
            </button>
            {tab === "companies" && <Btn onClick={() => { setCForm(blankCo); openDlg("createCompany"); }}><Plus size={14}/>New Company</Btn>}
            {(tab === "users" || tab === "trainers") && <Btn variant="success" onClick={() => { setUForm({ ...blankUser, role: tab === "trainers" ? "ROLE_TRAINER" : "ROLE_USER" }); openDlg("createUser"); }}><UserPlus size={14}/>New User</Btn>}
          </div>
        </header>

        <main style={{ padding:28 }}>
          {/* ══ OVERVIEW ══════════════════════════════════════════════════ */}
          {tab === "overview" && (
            <>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(175px,1fr))", gap:14, marginBottom:26 }}>
                <StatCard label="Companies" value={companies.length} icon={<Building2 size={17}/>} rgb="99,102,241" sub={`${activeCos.length} active`} delay={0}/>
                <StatCard label="Total Users" value={users.length} icon={<Users2 size={17}/>} rgb="16,185,129" sub={`${regularUsers.length} students`} delay={0.05}/>
                <StatCard label="Trainers" value={trainers.length} icon={<GraduationCap size={17}/>} rgb="59,130,246" sub="Active instructors" delay={0.1}/>
                <StatCard label="Admins" value={admins.length + superAdmins.length} icon={<ShieldCheck size={17}/>} rgb="139,92,246" sub={`${superAdmins.length} super`} delay={0.15}/>
                <StatCard label="Activity" value={`${activeRate}%`} icon={<TrendingUp size={17}/>} rgb="251,146,60" sub="Companies active" delay={0.2}/>
              </div>

              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18 }}>
                {/* User breakdown */}
                <div style={{ background:"rgba(255,255,255,.02)", border:"1px solid rgba(255,255,255,.06)", borderRadius:20, overflow:"hidden", animation:"slideUp .5s .25s both" }}>
                  <div style={{ padding:"18px 22px 14px", borderBottom:"1px solid rgba(255,255,255,.05)", display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:30, height:30, borderRadius:9, background:"rgba(99,102,241,.2)", display:"flex", alignItems:"center", justifyContent:"center" }}><PieChart size={14} style={{ color:"#818cf8" }}/></div>
                    <h3 style={{ fontFamily:"'Outfit',sans-serif", fontSize:14, fontWeight:800, color:"#e2e8f0", margin:0 }}>User Breakdown</h3>
                    <span style={{ marginLeft:"auto", fontSize:11, color:"#475569" }}>{users.length} total</span>
                  </div>
                  <div style={{ padding:"14px 22px" }}>
                    {[
                      { label: "Students", count: regularUsers.length, color: "#818cf8" },
                      { label: "Trainers", count: trainers.length, color: "#34d399" },
                      { label: "Admins", count: admins.length, color: "#60a5fa" },
                      { label: "Super Admins", count: superAdmins.length, color: "#c084fc" }
                    ].map((row, i, arr) => (
                      <div key={i} style={{ display:"flex", alignItems:"center", gap:11, padding:"9px 0", borderBottom: i < arr.length - 1 ? "1px solid rgba(255,255,255,.04)" : "none" }}>
                        <div style={{ width:9, height:9, borderRadius:"50%", background:row.color, flexShrink:0 }}/>
                        <span style={{ fontSize:13, color:"#94a3b8", flex:1 }}>{row.label}</span>
                        <div style={{ flex:1, height:4, background:"rgba(255,255,255,.05)", borderRadius:2, overflow:"hidden" }}>
                          <div style={{ height:"100%", width: users.length > 0 ? `${Math.round((row.count / users.length) * 100)}%` : "0%", background:row.color, borderRadius:2, transition:"width 1s ease" }}/>
                        </div>
                        <span style={{ fontSize:13, fontWeight:700, color:"#e2e8f0", minWidth:22, textAlign:"right" }}>{row.count}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top companies */}
                <div style={{ background:"rgba(255,255,255,.02)", border:"1px solid rgba(255,255,255,.06)", borderRadius:20, overflow:"hidden", animation:"slideUp .5s .3s both" }}>
                  <div style={{ padding:"18px 22px 14px", borderBottom:"1px solid rgba(255,255,255,.05)", display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:30, height:30, borderRadius:9, background:"rgba(16,185,129,.2)", display:"flex", alignItems:"center", justifyContent:"center" }}><Award size={14} style={{ color:"#34d399" }}/></div>
                    <h3 style={{ fontFamily:"'Outfit',sans-serif", fontSize:14, fontWeight:800, color:"#e2e8f0", margin:0 }}>Top Companies</h3>
                    <button onClick={() => setTab("companies")} style={{ marginLeft:"auto", fontSize:11, color:"#6366f1", background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:4, fontFamily:"inherit", fontWeight:700 }}>All <ChevronRight size={11}/></button>
                  </div>
                  <div style={{ padding:"10px 22px" }}>
                    {enriched.slice(0, 5).map((c, i) => (
                      <div key={c.id} style={{ display:"flex", alignItems:"center", gap:11, padding:"8px 0", borderBottom: i < 4 ? "1px solid rgba(255,255,255,.04)" : "none" }}>
                        <span style={{ fontFamily:"'Outfit',sans-serif", fontSize:13, fontWeight:900, color:"#334155", width:18, flexShrink:0 }}>#{i + 1}</span>
                        <div style={{ width:30, height:30, borderRadius:8, overflow:"hidden", flexShrink:0 }}><img src={c.companyLogo || avatarUrl(c.companyName)} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }}/></div>
                        <span style={{ fontSize:13, fontWeight:600, color:"#e2e8f0", flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{c.companyName}</span>
                        <span style={{ fontSize:11, color:"#64748b", whiteSpace:"nowrap" }}>{c.memberCount} members</span>
                        <StatusBadge status={c.statue}/>
                      </div>
                    ))}
                    {enriched.length === 0 && <p style={{ color:"#475569", fontSize:13, textAlign:"center", padding:"20px 0" }}>No companies yet</p>}
                  </div>
                </div>

                {/* Recent users */}
                <div style={{ background:"rgba(255,255,255,.02)", border:"1px solid rgba(255,255,255,.06)", borderRadius:20, overflow:"hidden", animation:"slideUp .5s .35s both" }}>
                  <div style={{ padding:"18px 22px 14px", borderBottom:"1px solid rgba(255,255,255,.05)", display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:30, height:30, borderRadius:9, background:"rgba(59,130,246,.2)", display:"flex", alignItems:"center", justifyContent:"center" }}><Users2 size={14} style={{ color:"#60a5fa" }}/></div>
                    <h3 style={{ fontFamily:"'Outfit',sans-serif", fontSize:14, fontWeight:800, color:"#e2e8f0", margin:0 }}>Recent Users</h3>
                    <button onClick={() => setTab("users")} style={{ marginLeft:"auto", fontSize:11, color:"#6366f1", background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:4, fontFamily:"inherit", fontWeight:700 }}>All <ChevronRight size={11}/></button>
                  </div>
                  <div style={{ padding:"10px 22px" }}>
                    {[...users].reverse().slice(0, 6).map((u, i, arr) => (
                      <div key={u.id} style={{ display:"flex", alignItems:"center", gap:11, padding:"8px 0", borderBottom: i < arr.length - 1 ? "1px solid rgba(255,255,255,.04)" : "none" }}>
                        <div style={{ width:32, height:32, borderRadius:"50%", background: u.role === "ROLE_TRAINER" ? "linear-gradient(135deg,#059669,#10b981)" : u.role?.includes("ADMIN") ? "linear-gradient(135deg,#6366f1,#8b5cf6)" : "linear-gradient(135deg,#334155,#475569)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:800, color:"#fff", flexShrink:0 }}>{initials(u.firstName, u.lastName)}</div>
                        <div style={{ flex:1, minWidth:0 }}>
                          <p style={{ fontSize:13, fontWeight:600, color:"#e2e8f0", margin:0, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{u.firstName} {u.lastName}</p>
                          <p style={{ fontSize:11, color:"#64748b", margin:0, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{u.email}</p>
                        </div>
                        <RoleBadge role={u.role}/>
                      </div>
                    ))}
                    {users.length === 0 && <p style={{ color:"#475569", fontSize:13, textAlign:"center", padding:"20px 0" }}>No users yet</p>}
                  </div>
                </div>

                {/* System health */}
                <div style={{ background:"rgba(255,255,255,.02)", border:"1px solid rgba(255,255,255,.06)", borderRadius:20, overflow:"hidden", animation:"slideUp .5s .4s both" }}>
                  <div style={{ padding:"18px 22px 14px", borderBottom:"1px solid rgba(255,255,255,.05)", display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:30, height:30, borderRadius:9, background:"rgba(251,146,60,.2)", display:"flex", alignItems:"center", justifyContent:"center" }}><Activity size={14} style={{ color:"#fb923c" }}/></div>
                    <h3 style={{ fontFamily:"'Outfit',sans-serif", fontSize:14, fontWeight:800, color:"#e2e8f0", margin:0 }}>System Health</h3>
                  </div>
                  <div style={{ padding:"20px 22px" }}>
                    {[
                      { label: "Company Activity Rate", v: activeCos.length, t: companies.length, color: "#34d399" },
                      { label: "Trainer Coverage", v: trainers.length, t: users.length, color: "#818cf8" },
                      { label: "Admin Coverage", v: admins.length + superAdmins.length, t: users.length, color: "#60a5fa" },
                    ].map((item, i) => {
                      const pct = item.t > 0 ? Math.round((item.v / item.t) * 100) : 0;
                      return (
                        <div key={i} style={{ marginBottom: i < 2 ? 18 : 0 }}>
                          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                            <span style={{ fontSize:12, color:"#94a3b8" }}>{item.label}</span>
                            <span style={{ fontSize:12, fontWeight:700, color:item.color }}>{pct}%</span>
                          </div>
                          <div style={{ height:6, background:"rgba(255,255,255,.05)", borderRadius:3, overflow:"hidden" }}>
                            <div style={{ height:"100%", width:`${pct}%`, background:item.color, borderRadius:3, transition:"width 1.2s ease" }}/>
                          </div>
                          <p style={{ fontSize:11, color:"#475569", margin:"4px 0 0" }}>{item.v} of {item.t}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ══ COMPANIES ═════════════════════════════════════════════════ */}
          {tab === "companies" && (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(310px,1fr))", gap:15, animation:"slideUp .4s both" }}>
              {filteredCos.map((c, idx) => (
                <div key={c.id} className="co-card" style={{ background:"rgba(255,255,255,.02)", border:"1px solid rgba(255,255,255,.07)", borderRadius:20, padding:22, transition:"all .25s", animation: `slideUp .4s ${idx * 0.04}s both` }}>
                  <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:14 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                      <div style={{ width:48, height:48, borderRadius:13, overflow:"hidden", border:"2px solid rgba(99,102,241,.22)", flexShrink:0 }}>
                        <img src={c.companyLogo || avatarUrl(c.companyName)} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
                      </div>
                      <div>
                        <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:15, fontWeight:800, color:"#f1f5f9", margin:"0 0 5px" }}>{c.companyName}</p>
                        <StatusBadge status={c.statue}/>
                      </div>
                    </div>
                    <div style={{ display:"flex", gap:6 }}>
                      <button title="View" onClick={() => openViewCompany(c)} style={{ width:30, height:30, borderRadius:8, background:"rgba(16,185,129,.1)", border:"1px solid rgba(16,185,129,.2)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#34d399" }}><Eye size={13}/></button>
                      <button title="Edit" onClick={() => { setECompany({ ...c }); openDlg("editCompany"); }} style={{ width:30, height:30, borderRadius:8, background:"rgba(99,102,241,.1)", border:"1px solid rgba(99,102,241,.2)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#818cf8" }}><Edit2 size={13}/></button>
                      <button title="Delete" onClick={() => handleDeleteCompany(c.id, c.companyName)} style={{ width:30, height:30, borderRadius:8, background:"rgba(239,68,68,.08)", border:"1px solid rgba(239,68,68,.18)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#f87171" }}><Trash2 size={13}/></button>
                    </div>
                  </div>
                  {c.companyEmail && <p style={{ fontSize:12, color:"#64748b", margin:"0 0 4px", display:"flex", alignItems:"center", gap:6 }}><Mail size={11}/>{c.companyEmail}</p>}
                  {c.companyAddress && <p style={{ fontSize:12, color:"#64748b", margin:"0 0 12px", display:"flex", alignItems:"center", gap:6 }}><MapPin size={11}/>{c.companyAddress}</p>}
                  {c.companyDescription && <p style={{ fontSize:12, color:"#475569", margin:"0 0 14px", display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>{c.companyDescription}</p>}
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, borderTop:"1px solid rgba(255,255,255,.05)", paddingTop:14 }}>
                    <div style={{ textAlign:"center", padding:"10px 0", background:"rgba(255,255,255,.02)", borderRadius:10 }}>
                      <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:22, fontWeight:900, color:"#818cf8", margin:"0 0 2px" }}>{c.memberCount}</p>
                      <p style={{ fontSize:10, color:"#475569", margin:0, fontWeight:700, textTransform:"uppercase", letterSpacing:".05em" }}>Members</p>
                    </div>
                    <div style={{ textAlign:"center", padding:"10px 0", background:"rgba(255,255,255,.02)", borderRadius:10 }}>
                      <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:22, fontWeight:900, color:"#34d399", margin:"0 0 2px" }}>{c.trainerCount}</p>
                      <p style={{ fontSize:10, color:"#475569", margin:0, fontWeight:700, textTransform:"uppercase", letterSpacing:".05em" }}>Trainers</p>
                    </div>
                  </div>
                </div>
              ))}
              {filteredCos.length === 0 && (
                <div style={{ gridColumn:"1/-1", textAlign:"center", padding:"80px 20px", color:"#475569" }}>
                  <Building2 size={48} style={{ opacity:.18, margin:"0 auto 14px", display:"block" }}/>
                  <h3 style={{ fontSize:15, color:"#64748b", margin:"0 0 6px" }}>No companies found</h3>
                  <p style={{ fontSize:13, margin:0 }}>{search ? `No results for "${search}"` : "Create your first company"}</p>
                </div>
              )}
            </div>
          )}

          {/* ══ USERS / TRAINERS ══════════════════════════════════════════ */}
          {(tab === "users" || tab === "trainers") && (() => {
            const rows = tab === "trainers" ? filteredTrainers : filteredUsers;
            return (
              <div style={{ background:"rgba(255,255,255,.02)", border:"1px solid rgba(255,255,255,.06)", borderRadius:20, overflow:"hidden", animation:"slideUp .4s both" }}>
                <table style={{ width:"100%", borderCollapse:"collapse" }}>
                  <thead>
                    <tr style={{ background:"rgba(255,255,255,.025)", borderBottom:"1px solid rgba(255,255,255,.06)" }}>
                      {["User", "Email", "Phone", "Company", "Role", "Actions"].map((h) => (
                        <th key={h} style={{ textAlign:"left", padding:"12px 18px", fontSize:10, fontWeight:700, color:"#475569", textTransform:"uppercase", letterSpacing:".07em" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((u, i) => (
                      <tr key={u.id} className="tr" style={{ borderBottom:"1px solid rgba(255,255,255,.04)", transition:"background .12s", animation: `slideR .3s ${i * 0.03}s both` }}>
                        <td style={{ padding:"13px 18px" }}>
                          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                            <div style={{ width:34, height:34, borderRadius:"50%", background: u.role === "ROLE_TRAINER" ? "linear-gradient(135deg,#059669,#10b981)" : u.role?.includes("ADMIN") ? "linear-gradient(135deg,#6366f1,#8b5cf6)" : "linear-gradient(135deg,#334155,#475569)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:800, color:"#fff", flexShrink:0 }}>{initials(u.firstName, u.lastName)}</div>
                            <p style={{ fontSize:13, fontWeight:600, color:"#e2e8f0", margin:0 }}>{u.firstName} {u.lastName}</p>
                          </div>
                        </td>
                        <td style={{ padding:"13px 18px", fontSize:13, color:"#64748b" }}>{u.email}</td>
                        <td style={{ padding:"13px 18px", fontSize:13, color:"#64748b" }}>{u.phone || <span style={{ color:"#334155" }}>—</span>}</td>
                        <td style={{ padding:"13px 18px", fontSize:13, color:"#64748b" }}>
                          {companies.find((c) => c.id === u.companyId)?.companyName || u.companyName || <span style={{ color:"#334155" }}>—</span>}
                        </td>
                        <td style={{ padding:"13px 18px" }}><RoleBadge role={u.role}/></td>
                        <td style={{ padding:"13px 18px" }}>
                          <div style={{ display:"flex", gap:7 }}>
                            <button title="Edit" onClick={() => { setEUser({ ...u }); openDlg("editUser"); }} style={{ width:30, height:30, borderRadius:8, background:"rgba(99,102,241,.1)", border:"1px solid rgba(99,102,241,.2)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#818cf8" }}><Edit2 size={13}/></button>
                            <button title="Delete" onClick={() => handleDeleteUser(u.id, `${u.firstName} ${u.lastName}`)} style={{ width:30, height:30, borderRadius:8, background:"rgba(239,68,68,.08)", border:"1px solid rgba(239,68,68,.18)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"#f87171" }}><Trash2 size={13}/></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {rows.length === 0 && (
                  <div style={{ textAlign:"center", padding:"60px 20px", color:"#475569" }}>
                    <Users2 size={40} style={{ opacity:.18, margin:"0 auto 14px", display:"block" }}/>
                    <h3 style={{ fontSize:14, color:"#64748b", margin:0 }}>{search ? `No results for "${search}"` : tab === "trainers" ? "No trainers found" : "No users found"}</h3>
                  </div>
                )}
              </div>
            );
          })()}

          {/* ══ ANALYTICS ═════════════════════════════════════════════════ */}
          {tab === "analytics" && (
            <div style={{ animation:"slideUp .4s both" }}>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:14, marginBottom:24 }}>
                <StatCard label="Total Users" value={users.length} icon={<Users2 size={17}/>} rgb="99,102,241" sub="All roles" delay={0}/>
                <StatCard label="Active Companies" value={activeCos.length} icon={<Building2 size={17}/>} rgb="16,185,129" sub={`${activeRate}% rate`} delay={0.05}/>
                <StatCard label="Inactive Companies" value={companies.length - activeCos.length} icon={<AlertCircle size={17}/>} rgb="239,68,68" sub="Needs attention" delay={0.1}/>
                <StatCard label="Trainer Ratio" value={users.length > 0 ? `${Math.round((trainers.length / users.length) * 100)}%` : "0%"} icon={<GraduationCap size={17}/>} rgb="59,130,246" sub={`${trainers.length} trainers`} delay={0.15}/>
              </div>

              <div style={{ background:"rgba(255,255,255,.02)", border:"1px solid rgba(255,255,255,.06)", borderRadius:20, overflow:"hidden" }}>
                <div style={{ padding:"18px 22px", borderBottom:"1px solid rgba(255,255,255,.05)", display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:30, height:30, borderRadius:9, background:"rgba(99,102,241,.2)", display:"flex", alignItems:"center", justifyContent:"center" }}><Layers size={14} style={{ color:"#818cf8" }}/></div>
                  <h3 style={{ fontFamily:"'Outfit',sans-serif", fontSize:14, fontWeight:800, color:"#e2e8f0", margin:0 }}>Company Breakdown — Live from DB</h3>
                  <span style={{ marginLeft:"auto", fontSize:11, color:"#475569" }}>{companies.length} companies</span>
                </div>
                <table style={{ width:"100%", borderCollapse:"collapse" }}>
                  <thead>
                    <tr style={{ background:"rgba(255,255,255,.02)", borderBottom:"1px solid rgba(255,255,255,.05)" }}>
                      {["Company", "Status", "Members", "Trainers", "Member Share"].map((h) => (
                        <th key={h} style={{ textAlign:"left", padding:"11px 18px", fontSize:10, fontWeight:700, color:"#475569", textTransform:"uppercase", letterSpacing:".07em" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {enriched.map((c) => (
                      <tr key={c.id} className="tr" style={{ borderBottom:"1px solid rgba(255,255,255,.04)", transition:"background .12s" }}>
                        <td style={{ padding:"12px 18px" }}>
                          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                            <div style={{ width:28, height:28, borderRadius:7, overflow:"hidden", flexShrink:0 }}><img src={c.companyLogo || avatarUrl(c.companyName)} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }}/></div>
                            <span style={{ fontSize:13, fontWeight:600, color:"#e2e8f0" }}>{c.companyName}</span>
                          </div>
                        </td>
                        <td style={{ padding:"12px 18px" }}><StatusBadge status={c.statue}/></td>
                        <td style={{ padding:"12px 18px", fontSize:13, fontWeight:700, color:"#818cf8" }}>{c.memberCount}</td>
                        <td style={{ padding:"12px 18px", fontSize:13, fontWeight:700, color:"#34d399" }}>{c.trainerCount}</td>
                        <td style={{ padding:"12px 18px" }}>
                          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                            <div style={{ flex:1, height:5, background:"rgba(255,255,255,.05)", borderRadius:3, overflow:"hidden", minWidth:80 }}>
                              <div style={{ height:"100%", width: users.length > 0 ? `${Math.round((c.memberCount / users.length) * 100)}%` : "0%", background:"linear-gradient(90deg,#6366f1,#8b5cf6)", borderRadius:3 }}/>
                            </div>
                            <span style={{ fontSize:12, color:"#64748b", minWidth:32 }}>{users.length > 0 ? Math.round((c.memberCount / users.length) * 100) : 0}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {enriched.length === 0 && (
                  <div style={{ textAlign:"center", padding:"60px 20px", color:"#475569" }}>
                    <BarChart3 size={40} style={{ opacity:.18, margin:"0 auto 14px", display:"block" }}/>
                    <p style={{ fontSize:13, margin:0 }}>No data available</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ══════════ MODALS ══════════════════════════════════════════════════ */}

      {/* CREATE COMPANY */}
      <Modal open={dlg.createCompany} onClose={() => closeDlg("createCompany")} title="New Company" icon={<Building2 size={19} color="white"/>}
        footer={<><Btn variant="ghost" onClick={() => closeDlg("createCompany")}>Cancel</Btn><Btn onClick={handleCreateCompany}><Plus size={14}/>Create</Btn></>}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:13, paddingBottom:4 }}>
          <Field label="Company Name *"><Inp placeholder="Tech Solutions" value={cForm.companyName} onChange={(e) => setCForm({ ...cForm, companyName: e.target.value })}/></Field>
          <Field label="Email *"><Inp type="email" placeholder="contact@co.com" value={cForm.companyEmail} onChange={(e) => setCForm({ ...cForm, companyEmail: e.target.value })}/></Field>
          <Field label="Address"><Inp placeholder="Tunis, Tunisia" value={cForm.companyAddress} onChange={(e) => setCForm({ ...cForm, companyAddress: e.target.value })}/></Field>
          <Field label="Fax"><Inp placeholder="12345678" value={cForm.companyFax} onChange={(e) => setCForm({ ...cForm, companyFax: e.target.value })}/></Field>
          <Field label="Logo URL" span2><Inp placeholder="https://..." value={cForm.companyLogo} onChange={(e) => setCForm({ ...cForm, companyLogo: e.target.value })}/></Field>
          <Field label="Status"><Sel value={cForm.statue} onChange={(e) => setCForm({ ...cForm, statue: e.target.value })}><option value="Active">Active</option><option value="Inactive">Inactive</option></Sel></Field>
          <Field label="Description" span2><Tex rows={3} placeholder="Brief description…" value={cForm.companyDescription} onChange={(e) => setCForm({ ...cForm, companyDescription: e.target.value })}/></Field>
        </div>
      </Modal>

      {/* EDIT COMPANY */}
      <Modal open={dlg.editCompany} onClose={() => closeDlg("editCompany")} title="Edit Company" icon={<Edit2 size={19} color="white"/>} accent="linear-gradient(135deg,#2563eb,#3b82f6)"
        footer={<><Btn variant="ghost" onClick={() => closeDlg("editCompany")}>Cancel</Btn><Btn onClick={handleUpdateCompany}><Save size={14}/>Save</Btn></>}>
        {eCompany && (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:13, paddingBottom:4 }}>
            <Field label="Company Name"><Inp value={eCompany.companyName || ""} onChange={(e) => setECompany({ ...eCompany, companyName: e.target.value })}/></Field>
            <Field label="Email"><Inp type="email" value={eCompany.companyEmail || ""} onChange={(e) => setECompany({ ...eCompany, companyEmail: e.target.value })}/></Field>
            <Field label="Address"><Inp value={eCompany.companyAddress || ""} onChange={(e) => setECompany({ ...eCompany, companyAddress: e.target.value })}/></Field>
            <Field label="Fax"><Inp value={eCompany.companyFax || ""} onChange={(e) => setECompany({ ...eCompany, companyFax: e.target.value })}/></Field>
            <Field label="Status"><Sel value={eCompany.statue} onChange={(e) => setECompany({ ...eCompany, statue: e.target.value })}><option value="Active">Active</option><option value="Inactive">Inactive</option></Sel></Field>
            <Field label="Logo URL"><Inp value={eCompany.companyLogo || ""} onChange={(e) => setECompany({ ...eCompany, companyLogo: e.target.value })}/></Field>
            <Field label="Description" span2><Tex rows={3} value={eCompany.companyDescription || ""} onChange={(e) => setECompany({ ...eCompany, companyDescription: e.target.value })}/></Field>
          </div>
        )}
      </Modal>

      {/* VIEW COMPANY */}
      <Modal open={dlg.viewCompany} onClose={() => closeDlg("viewCompany")} title={viewCo?.companyName || "Details"} icon={<Eye size={19} color="white"/>} accent="linear-gradient(135deg,#059669,#10b981)"
        footer={<Btn variant="ghost" onClick={() => closeDlg("viewCompany")}>Close</Btn>}>
        {viewCo && (
          <div style={{ paddingBottom:4 }}>
            <div style={{ display:"flex", gap:14, marginBottom:18, padding:16, background:"rgba(255,255,255,.02)", border:"1px solid rgba(255,255,255,.06)", borderRadius:14 }}>
              <div style={{ width:54, height:54, borderRadius:13, overflow:"hidden", flexShrink:0 }}><img src={viewCo.companyLogo || avatarUrl(viewCo.companyName)} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }}/></div>
              <div>
                <p style={{ fontFamily:"'Outfit',sans-serif", fontSize:16, fontWeight:900, color:"#f1f5f9", margin:"0 0 6px" }}>{viewCo.companyName}</p>
                <StatusBadge status={viewCo.statue}/>
                {viewCo.companyDescription && <p style={{ fontSize:12, color:"#64748b", margin:"8px 0 0" }}>{viewCo.companyDescription}</p>}
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:18 }}>
              {[
                { icon: <Mail size={12}/>, label: "Email", val: viewCo.companyEmail },
                { icon: <MapPin size={12}/>, label: "Address", val: viewCo.companyAddress },
                { icon: <Phone size={12}/>, label: "Fax", val: viewCo.companyFax },
                { icon: <Users2 size={12}/>, label: "Members", val: users.filter((u) => u.companyId === viewCo.id || u.companyName === viewCo.companyName).length },
              ].map((item, i) => (
                <div key={i} style={{ padding:"10px 13px", background:"rgba(255,255,255,.02)", border:"1px solid rgba(255,255,255,.05)", borderRadius:11 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:4, color:"#475569" }}>{item.icon}<span style={{ fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:".06em" }}>{item.label}</span></div>
                  <p style={{ fontSize:13, fontWeight:700, color:"#e2e8f0", margin:0 }}>{item.val || "—"}</p>
                </div>
              ))}
            </div>
            <p style={{ fontSize:10, fontWeight:700, color:"#64748b", textTransform:"uppercase", letterSpacing:".07em", marginBottom:10 }}>Trainers ({viewTrainers.length})</p>
            {viewTrainers.length > 0 ? viewTrainers.map((t, i) => (
              <div key={t.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 0", borderBottom: i < viewTrainers.length - 1 ? "1px solid rgba(255,255,255,.04)" : "none" }}>
                <div style={{ width:30, height:30, borderRadius:"50%", background:"linear-gradient(135deg,#059669,#10b981)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:800, color:"#fff" }}>{initials(t.firstName, t.lastName)}</div>
                <div style={{ flex:1 }}>
                  <p style={{ fontSize:13, fontWeight:600, color:"#e2e8f0", margin:0 }}>{t.firstName} {t.lastName}</p>
                  <p style={{ fontSize:11, color:"#64748b", margin:0 }}>{t.email}</p>
                </div>
                <RoleBadge role={t.role}/>
              </div>
            )) : <p style={{ fontSize:12, color:"#475569", textAlign:"center", padding:"14px 0" }}>No trainers assigned</p>}
          </div>
        )}
      </Modal>

      {/* CREATE USER */}
      <Modal open={dlg.createUser} onClose={() => closeDlg("createUser")} title="New User" icon={<UserPlus size={19} color="white"/>} accent="linear-gradient(135deg,#059669,#10b981)"
        footer={<><Btn variant="ghost" onClick={() => closeDlg("createUser")}>Cancel</Btn><Btn variant="success" onClick={handleCreateUser}><UserPlus size={14}/>Create</Btn></>}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:13, paddingBottom:4 }}>
          <Field label="First Name *"><Inp placeholder="Ahmed" value={uForm.firstName} onChange={(e) => setUForm({ ...uForm, firstName: e.target.value })}/></Field>
          <Field label="Last Name *"><Inp placeholder="Ben Ali" value={uForm.lastName} onChange={(e) => setUForm({ ...uForm, lastName: e.target.value })}/></Field>
          <Field label="Email *"><Inp type="email" placeholder="user@example.com" value={uForm.email} onChange={(e) => setUForm({ ...uForm, email: e.target.value })}/></Field>
          <Field label="Phone"><Inp type="tel" placeholder="12345678" value={uForm.phone} onChange={(e) => setUForm({ ...uForm, phone: e.target.value })}/></Field>
          <Field label="Password *"><Inp type="password" placeholder="••••••••" value={uForm.password} onChange={(e) => setUForm({ ...uForm, password: e.target.value })}/></Field>
          <Field label="Role"><Sel value={uForm.role} onChange={(e) => setUForm({ ...uForm, role: e.target.value })}><option value="ROLE_USER">User</option><option value="ROLE_TRAINER">Trainer</option><option value="ROLE_ADMIN">Admin</option></Sel></Field>
          <Field label="Company" span2><Sel value={uForm.companyId} onChange={(e) => setUForm({ ...uForm, companyId: e.target.value })}><option value="">None</option>{companies.map((c) => <option key={c.id} value={c.id}>{c.companyName}</option>)}</Sel></Field>
        </div>
      </Modal>

      {/* EDIT USER */}
      <Modal open={dlg.editUser} onClose={() => closeDlg("editUser")} title="Edit User" icon={<Edit2 size={19} color="white"/>} accent="linear-gradient(135deg,#2563eb,#3b82f6)"
        footer={<><Btn variant="ghost" onClick={() => closeDlg("editUser")}>Cancel</Btn><Btn onClick={handleUpdateUser}><Save size={14}/>Save</Btn></>}>
        {eUser && (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:13, paddingBottom:4 }}>
            <Field label="First Name"><Inp value={eUser.firstName || ""} onChange={(e) => setEUser({ ...eUser, firstName: e.target.value })}/></Field>
            <Field label="Last Name"><Inp value={eUser.lastName || ""} onChange={(e) => setEUser({ ...eUser, lastName: e.target.value })}/></Field>
            <Field label="Email" span2><Inp type="email" value={eUser.email || ""} onChange={(e) => setEUser({ ...eUser, email: e.target.value })}/></Field>
            <Field label="Phone"><Inp value={eUser.phone || ""} onChange={(e) => setEUser({ ...eUser, phone: e.target.value })}/></Field>
            <Field label="Role"><Sel value={eUser.role} onChange={(e) => setEUser({ ...eUser, role: e.target.value })}><option value="ROLE_USER">User</option><option value="ROLE_TRAINER">Trainer</option><option value="ROLE_ADMIN">Admin</option><option value="ROLE_SUPER_ADMIN">Super Admin</option></Sel></Field>
            <Field label="Assign to Company" span2>
              <Sel value={eUser.companyId || ""} onChange={(e) => setEUser({ ...eUser, companyId: Number(e.target.value) || null })}>
                <option value="">None</option>
                {companies.map((c) => <option key={c.id} value={c.id}>{c.companyName}</option>)}
              </Sel>
            </Field>
          </div>
        )}
      </Modal>
    </div>
  );
}