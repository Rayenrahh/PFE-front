import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { useUIStore } from '@/stores/uiStore'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Menu,
  X,
  Sun,
  Moon,
  GraduationCap,
  Home,
  BookOpen,
  LayoutDashboard,
  User,
  Award,
  LogOut,
  Sparkles,
  ChevronDown,
} from 'lucide-react'

const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuthStore()
  const { theme, toggleTheme } = useUIStore()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = () => {
    localStorage.clear()
    sessionStorage.clear()
    logout()
    window.location.href = '/login'
  }

  const getInitials = () => {
    if (!user) return 'U'
    return `${user.firstName[0]}${user.lastName[0]}`
  }

  const isActive = (path: string) => location.pathname === path

  const navLinks = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/courses', label: 'Courses', icon: BookOpen },
  ]

  const roleLinks = () => {
    if (!user) return []
    switch (user.role) {
      case 'ROLE_SUPER_ADMIN':
      case 'ROLE_ADMIN':
        return [{ to: '/admin', label: 'Admin Panel', icon: LayoutDashboard }]
      case 'ROLE_TRAINER':
        return [{ to: '/trainer', label: 'Trainer Panel', icon: LayoutDashboard }]
      default:
        return [{ to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard }]
    }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=Syne:wght@700;800&display=swap');

        .nb-root { font-family: 'IBM Plex Sans', sans-serif; }
        .nb-logo-text { font-family: 'Syne', sans-serif; }

        .nb-nav {
          position: sticky;
          top: 0;
          z-index: 100;
          transition: all 0.3s ease;
        }

        .nb-nav.scrolled {
          background: rgba(6, 6, 18, 0.92);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(99, 102, 241, 0.2);
          box-shadow: 0 4px 32px rgba(0, 0, 0, 0.4);
        }

        .nb-nav.top {
          background: rgba(6, 6, 18, 0.7);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .nb-link {
          position: relative;
          font-size: 14px;
          font-weight: 500;
          color: #94a3b8;
          text-decoration: none;
          padding: 6px 2px;
          transition: color 0.2s;
        }

        .nb-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #6366f1, #8b5cf6);
          border-radius: 2px;
          transition: width 0.25s ease;
        }

        .nb-link:hover { color: #e2e8f0; }
        .nb-link:hover::after { width: 100%; }
        .nb-link.active { color: #a5b4fc; }
        .nb-link.active::after { width: 100%; }

        .nb-logo-glow {
          filter: drop-shadow(0 0 8px rgba(99, 102, 241, 0.6));
          transition: filter 0.3s;
        }
        .nb-logo-glow:hover {
          filter: drop-shadow(0 0 14px rgba(139, 92, 246, 0.8));
        }

        .nb-avatar-btn {
          position: relative;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 2px solid rgba(99, 102, 241, 0.4);
          background: transparent;
          cursor: pointer;
          padding: 0;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .nb-avatar-btn:hover {
          border-color: #818cf8;
          box-shadow: 0 0 16px rgba(99, 102, 241, 0.4);
        }

        .nb-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 700;
          color: white;
          letter-spacing: 0.5px;
        }

        .nb-theme-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.04);
          color: #94a3b8;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .nb-theme-btn:hover {
          background: rgba(99, 102, 241, 0.15);
          border-color: rgba(99, 102, 241, 0.3);
          color: #a5b4fc;
        }

        .nb-btn-login {
          height: 36px;
          padding: 0 16px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: transparent;
          color: #94a3b8;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
        }
        .nb-btn-login:hover {
          background: rgba(255, 255, 255, 0.05);
          color: #e2e8f0;
          border-color: rgba(255, 255, 255, 0.2);
        }

        .nb-btn-register {
          height: 36px;
          padding: 0 16px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: white;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
          box-shadow: 0 4px 14px rgba(99, 102, 241, 0.35);
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .nb-btn-register:hover {
          background: linear-gradient(135deg, #818cf8, #a78bfa);
          box-shadow: 0 6px 20px rgba(99, 102, 241, 0.5);
          transform: translateY(-1px);
        }

        .nb-mobile-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.04);
          color: #94a3b8;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }

        .nb-mobile-menu {
          background: rgba(10, 10, 24, 0.98);
          border-top: 1px solid rgba(99, 102, 241, 0.15);
          padding: 16px;
          animation: slideDown 0.2s ease;
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .nb-mobile-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 10px;
          color: #94a3b8;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.15s;
          margin-bottom: 4px;
        }
        .nb-mobile-link:hover,
        .nb-mobile-link.active {
          background: rgba(99, 102, 241, 0.1);
          color: #a5b4fc;
        }

        .nb-mobile-logout {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 10px 12px;
          border-radius: 10px;
          border: none;
          background: rgba(239, 68, 68, 0.08);
          color: #f87171;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.15s;
          font-family: inherit;
          margin-top: 8px;
        }
        .nb-mobile-logout:hover {
          background: rgba(239, 68, 68, 0.15);
        }

        /* Override dropdown styles */
        [data-radix-popper-content-wrapper] {
          z-index: 200 !important;
        }
      `}</style>

      <nav className={`nb-root nb-nav ${scrolled ? 'scrolled' : 'top'}`}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>

            {/* Logo */}
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="nb-logo-glow">
                <GraduationCap style={{ width: 28, height: 28, color: '#818cf8' }} />
              </div>
              <span className="nb-logo-text" style={{
                fontSize: 20,
                fontWeight: 800,
                background: 'linear-gradient(135deg, #a5b4fc, #c084fc)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                LearnHub
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex" style={{ alignItems: 'center', gap: 28 }}>
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`nb-link ${isActive(link.to) ? 'active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
              {isAuthenticated && roleLinks().map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`nb-link ${isActive(link.to) ? 'active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>

              {/* Theme toggle */}
              <button className="nb-theme-btn" onClick={toggleTheme}>
                {theme === 'light'
                  ? <Moon style={{ width: 16, height: 16 }} />
                  : <Sun style={{ width: 16, height: 16 }} />
                }
              </button>

              {/* Auth */}
              {isAuthenticated && user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="nb-avatar-btn">
                      <div className="nb-avatar">{getInitials()}</div>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    style={{
                      background: '#0f1120',
                      border: '1px solid rgba(99,102,241,0.2)',
                      borderRadius: 14,
                      padding: '6px',
                      minWidth: 220,
                      boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
                    }}
                    align="end"
                    forceMount
                  >
                    <DropdownMenuLabel style={{ padding: '8px 10px 10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="nb-avatar" style={{ width: 36, height: 36, fontSize: 13, flexShrink: 0 }}>
                          {getInitials()}
                        </div>
                        <div>
                          <p style={{ fontSize: 14, fontWeight: 600, color: '#e2e8f0', margin: 0 }}>
                            {user.firstName} {user.lastName}
                          </p>
                          <p style={{ fontSize: 12, color: '#64748b', margin: 0 }}>
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator style={{ background: 'rgba(255,255,255,0.07)', margin: '4px 0' }} />
                    <DropdownMenuItem
                      onSelect={() => navigate('/profile')}
                      style={{ borderRadius: 8, padding: '8px 10px', cursor: 'pointer', color: '#94a3b8', fontSize: 14, gap: 8 }}
                    >
                      <User style={{ width: 15, height: 15 }} />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onSelect={() => navigate('/certificates')}
                      style={{ borderRadius: 8, padding: '8px 10px', cursor: 'pointer', color: '#94a3b8', fontSize: 14, gap: 8 }}
                    >
                      <Award style={{ width: 15, height: 15 }} />
                      Certificates
                    </DropdownMenuItem>
                    <DropdownMenuSeparator style={{ background: 'rgba(255,255,255,0.07)', margin: '4px 0' }} />
                    <DropdownMenuItem
                      onSelect={handleLogout}
                      style={{ borderRadius: 8, padding: '8px 10px', cursor: 'pointer', color: '#f87171', fontSize: 14, gap: 8, background: 'rgba(239,68,68,0.05)' }}
                    >
                      <LogOut style={{ width: 15, height: 15 }} />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <button className="nb-btn-login" onClick={() => navigate('/login')}>
                    Login
                  </button>
                  <button className="nb-btn-register" onClick={() => navigate('/register')}>
                    <Sparkles style={{ width: 14, height: 14 }} />
                    Get Started
                  </button>
                </div>
              )}

              {/* Mobile toggle */}
              <button
                className="nb-mobile-btn md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen
                  ? <X style={{ width: 16, height: 16 }} />
                  : <Menu style={{ width: 16, height: 16 }} />
                }
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="nb-mobile-menu md:hidden">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`nb-mobile-link ${isActive(link.to) ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <link.icon style={{ width: 16, height: 16 }} />
                  {link.label}
                </Link>
              ))}
              {isAuthenticated && roleLinks().map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`nb-mobile-link ${isActive(link.to) ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <link.icon style={{ width: 16, height: 16 }} />
                  {link.label}
                </Link>
              ))}
              {isAuthenticated && (
                <button className="nb-mobile-logout" onClick={handleLogout}>
                  <LogOut style={{ width: 16, height: 16 }} />
                  Logout
                </button>
              )}
              {!isAuthenticated && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
                  <button className="nb-btn-login" style={{ width: '100%' }} onClick={() => { navigate('/login'); setMobileMenuOpen(false) }}>
                    Login
                  </button>
                  <button className="nb-btn-register" style={{ width: '100%', justifyContent: 'center' }} onClick={() => { navigate('/register'); setMobileMenuOpen(false) }}>
                    <Sparkles style={{ width: 14, height: 14 }} />
                    Get Started
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </>
  )
}

export default Navbar