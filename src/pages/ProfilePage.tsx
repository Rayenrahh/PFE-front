import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuthStore } from '@/stores/authStore'
import { useUIStore } from '@/stores/uiStore'
import { authService } from '@/services/authService'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Loader2, User as UserIcon, Mail, Phone, Lock,
  Building, Save, Key, Shield, CheckCircle2, AlertCircle,
  Edit3, Settings
} from 'lucide-react'

const profileSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  phone: z.string().regex(/^[0-9]{8}$/, 'Phone must be exactly 8 digits'),
})

const passwordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters'),
  confirmPassword: z.string().min(6, 'Please confirm your password'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

type ProfileFormData = z.infer<typeof profileSchema>
type PasswordFormData = z.infer<typeof passwordSchema>

const ProfilePage: React.FC = () => {
  const { user, updateUser, logout } = useAuthStore()
  const { addNotification } = useUIStore()
  const [isLoading, setIsLoading] = useState(false)
  const [isPasswordLoading, setIsPasswordLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'info' | 'security'>('info')

  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    formState: { errors: profileErrors },
    reset: resetProfile,
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      phone: user?.phone || '',
    },
  })

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    formState: { errors: passwordErrors },
    reset: resetPassword,
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
  })

  useEffect(() => {
    if (user) {
      resetProfile({
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
      })
    }
  }, [user, resetProfile])

  const onProfileUpdate = async (data: ProfileFormData) => {
    setIsLoading(true)
    try {
      await authService.updateProfile(data)
      if (user) updateUser({ ...user, ...data })
      addNotification('Profile updated successfully!', 'success')
    } catch (error: any) {
      addNotification(error.response?.data?.error || 'Failed to update profile', 'error')
    } finally {
      setIsLoading(false)
    }
  }

  const onPasswordChange = async (data: PasswordFormData) => {
    setIsPasswordLoading(true)
    try {
      addNotification('Password changed successfully!', 'success')
      resetPassword()
      setTimeout(() => logout(), 2000)
    } catch (error: any) {
      addNotification(error.response?.data?.error || 'Failed to change password', 'error')
    } finally {
      setIsPasswordLoading(false)
    }
  }

  const getInitials = () => {
    if (!user) return 'U'
    return `${user.firstName[0]}${user.lastName[0]}`
  }

  const getRoleInfo = (role: string) => {
    switch (role) {
      case 'ROLE_SUPER_ADMIN':
        return { label: 'Super Administrator', cls: 'role-super', icon: <Shield size={11} /> }
      case 'ROLE_ADMIN':
        return { label: 'Company Administrator', cls: 'role-admin', icon: <Settings size={11} /> }
      case 'ROLE_TRAINER':
        return { label: 'Trainer', cls: 'role-trainer', icon: <CheckCircle2 size={11} /> }
      default:
        return { label: 'Student', cls: 'role-student', icon: <UserIcon size={11} /> }
    }
  }

  if (!user) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', background: '#060612' }}>
        <div style={{ position: 'relative' }}>
          <div style={{ width: 120, height: 120, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.3), transparent 70%)', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
          <Loader2 style={{ width: 32, height: 32, color: '#818cf8', animation: 'spin 1s linear infinite', position: 'relative' }} />
        </div>
      </div>
    )
  }

  const roleInfo = getRoleInfo(user.role)

  return (
    <div className="pp-root" dir="ltr">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600&family=Syne:wght@700;800&display=swap');

        .pp-root * { font-family: 'IBM Plex Sans', sans-serif; box-sizing: border-box; }
        .pp-root { min-height: 100vh; background: #060612; color: #e2e8f0; padding: 40px 24px; }

        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse-ring { 0%,100% { opacity: 0.6; transform: scale(1); } 50% { opacity: 1; transform: scale(1.08); } }

        .pp-inner { max-width: 860px; margin: 0 auto; }

        /* ── Hero Card ── */
        .pp-hero {
          position: relative; overflow: hidden; border-radius: 24px;
          background: linear-gradient(135deg, #1a1040 0%, #0d1b4b 50%, #0a2a1e 100%);
          border: 1px solid rgba(255,255,255,0.07);
          padding: 40px 40px 36px;
          margin-bottom: 24px;
          animation: fadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both;
        }
        .pp-hero-glow-1 { position: absolute; top: -60px; right: -40px; width: 260px; height: 260px; border-radius: 50%; background: radial-gradient(circle, rgba(99,102,241,0.3), transparent 70%); pointer-events: none; }
        .pp-hero-glow-2 { position: absolute; bottom: -60px; left: 60px; width: 200px; height: 200px; border-radius: 50%; background: radial-gradient(circle, rgba(16,185,129,0.2), transparent 70%); pointer-events: none; }
        .pp-hero-content { position: relative; z-index: 1; display: flex; align-items: center; gap: 28px; flex-wrap: wrap; }

        .pp-avatar-wrap { position: relative; flex-shrink: 0; }
        .pp-avatar-ring { position: absolute; inset: -4px; border-radius: 50%; background: linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4); padding: 2px; animation: pulse-ring 3s ease-in-out infinite; }
        .pp-avatar-ring-inner { width: 100%; height: 100%; border-radius: 50%; background: #0d1b4b; }
        .pp-avatar { width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #6366f1, #8b5cf6); display: flex; align-items: center; justify-content: center; font-family: 'Syne', sans-serif; font-size: 26px; font-weight: 800; color: white; position: relative; z-index: 1; }

        .pp-hero-info h1 { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 800; margin: 0 0 6px; background: linear-gradient(135deg, #fff 30%, #a5b4fc 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .pp-hero-info p { color: #64748b; font-size: 14px; margin: 0 0 12px; }

        .role-badge { display: inline-flex; align-items: center; gap: 5px; padding: 5px 12px; border-radius: 8px; font-size: 12px; font-weight: 600; }
        .role-super { background: rgba(167,139,250,0.15); color: #c084fc; border: 1px solid rgba(167,139,250,0.25); }
        .role-admin { background: rgba(99,102,241,0.15); color: #818cf8; border: 1px solid rgba(99,102,241,0.25); }
        .role-trainer { background: rgba(16,185,129,0.15); color: #34d399; border: 1px solid rgba(16,185,129,0.25); }
        .role-student { background: rgba(251,146,60,0.12); color: #fb923c; border: 1px solid rgba(251,146,60,0.2); }

        /* ── Tabs ── */
        .pp-tabs { display: flex; gap: 4px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 4px; width: fit-content; margin-bottom: 20px; }
        .pp-tab { display: inline-flex; align-items: center; gap: 7px; padding: 9px 20px; border-radius: 10px; border: none; background: transparent; color: #64748b; font-size: 13px; font-weight: 500; cursor: pointer; transition: all 0.2s; font-family: inherit; }
        .pp-tab.active { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; box-shadow: 0 4px 14px rgba(99,102,241,0.35); }
        .pp-tab:not(.active):hover { background: rgba(255,255,255,0.05); color: #94a3b8; }

        /* ── Panel card ── */
        .pp-card {
          background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.07);
          border-radius: 20px; overflow: hidden;
          animation: fadeUp 0.4s cubic-bezier(0.22,1,0.36,1) both;
        }
        .pp-card-header { padding: 24px 28px 20px; border-bottom: 1px solid rgba(255,255,255,0.06); }
        .pp-card-header h2 { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; color: #e2e8f0; margin: 0 0 4px; }
        .pp-card-header p { font-size: 13px; color: #64748b; margin: 0; }
        .pp-card-body { padding: 24px 28px; }
        .pp-card-footer { padding: 16px 28px 24px; }

        /* ── Form fields ── */
        .pp-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .pp-field { display: flex; flex-direction: column; gap: 7px; }
        .pp-label { font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.06em; }
        .pp-input-wrap { position: relative; }
        .pp-input-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: #475569; pointer-events: none; }
        .pp-input {
          width: 100%;
          background: rgba(255,255,255,0.04) !important;
          border: 1px solid rgba(255,255,255,0.1) !important;
          border-radius: 10px !important;
          color: #e2e8f0 !important;
          font-size: 14px;
          height: 42px !important;
          padding-left: 42px !important;
          transition: border-color 0.2s, box-shadow 0.2s;
          font-family: inherit;
        }
        .pp-input:focus { border-color: #6366f1 !important; box-shadow: 0 0 0 3px rgba(99,102,241,0.15) !important; outline: none; }
        .pp-input:disabled { opacity: 0.5; cursor: not-allowed; }
        .pp-input::placeholder { color: #475569; }
        .pp-input-no-icon { padding-left: 14px !important; }
        .pp-error { display: flex; align-items: center; gap: 5px; font-size: 12px; color: #f87171; margin-top: 2px; }
        .pp-hint { font-size: 11px; color: #475569; margin-top: 2px; }

        /* ── Submit button ── */
        .pp-btn { display: inline-flex; align-items: center; gap: 7px; height: 42px; padding: 0 22px; border-radius: 11px; border: none; color: white; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; font-family: inherit; }
        .pp-btn-primary { background: linear-gradient(135deg, #6366f1, #8b5cf6); box-shadow: 0 4px 16px rgba(99,102,241,0.35); }
        .pp-btn-primary:hover { background: linear-gradient(135deg, #818cf8, #a78bfa); box-shadow: 0 6px 24px rgba(99,102,241,0.5); transform: translateY(-1px); }
        .pp-btn-primary:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
        .pp-btn-danger { background: linear-gradient(135deg, #dc2626, #ef4444); box-shadow: 0 4px 14px rgba(239,68,68,0.3); }
        .pp-btn-danger:hover { background: linear-gradient(135deg, #ef4444, #f87171); box-shadow: 0 6px 20px rgba(239,68,68,0.4); transform: translateY(-1px); }
        .pp-btn-danger:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

        /* ── Warning box ── */
        .pp-warning { background: rgba(251,146,60,0.08); border: 1px solid rgba(251,146,60,0.2); border-radius: 10px; padding: 12px 16px; }
        .pp-warning p { font-size: 12px; color: #fdba74; margin: 0; line-height: 1.6; }

        /* ── Account info ── */
        .pp-info-row { display: flex; align-items: center; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid rgba(255,255,255,0.05); }
        .pp-info-row:last-child { border-bottom: none; }
        .pp-info-label { font-size: 13px; color: #64748b; }
        .pp-info-value { font-size: 13px; font-weight: 500; color: #e2e8f0; }

        @media (max-width: 640px) {
          .pp-root { padding: 20px 16px; }
          .pp-grid-2 { grid-template-columns: 1fr; }
          .pp-hero { padding: 24px 20px; }
          .pp-hero-content { flex-direction: column; text-align: center; }
          .pp-card-body, .pp-card-footer, .pp-card-header { padding-left: 20px; padding-right: 20px; }
        }
      `}</style>

      <div className="pp-inner">

        {/* Hero */}
        <div className="pp-hero">
          <div className="pp-hero-glow-1" />
          <div className="pp-hero-glow-2" />
          <div className="pp-hero-content">
            <div className="pp-avatar-wrap">
              <div className="pp-avatar-ring"><div className="pp-avatar-ring-inner" /></div>
              <div className="pp-avatar">{getInitials()}</div>
            </div>
            <div className="pp-hero-info">
              <h1>{user.firstName} {user.lastName}</h1>
              <p>{user.email}</p>
              <span className={`role-badge ${roleInfo.cls}`}>
                {roleInfo.icon}{roleInfo.label}
              </span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="pp-tabs">
          <button className={`pp-tab ${activeTab === 'info' ? 'active' : ''}`} onClick={() => setActiveTab('info')}>
            <UserIcon size={14} />Personal Information
          </button>
          <button className={`pp-tab ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}>
            <Lock size={14} />Security
          </button>
        </div>

        {/* Personal Info Tab */}
        {activeTab === 'info' && (
          <div className="pp-card" style={{ marginBottom: 20 }}>
            <div className="pp-card-header">
              <h2>Personal Information</h2>
              <p>Update your personal details</p>
            </div>
            <form onSubmit={handleProfileSubmit(onProfileUpdate)}>
              <div className="pp-card-body" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div className="pp-grid-2">
                  <div className="pp-field">
                    <label className="pp-label">First Name</label>
                    <div className="pp-input-wrap">
                      <UserIcon size={15} className="pp-input-icon" />
                      <Input className="pp-input" {...registerProfile('firstName')} />
                    </div>
                    {profileErrors.firstName && (
                      <p className="pp-error"><AlertCircle size={12} />{profileErrors.firstName.message}</p>
                    )}
                  </div>
                  <div className="pp-field">
                    <label className="pp-label">Last Name</label>
                    <div className="pp-input-wrap">
                      <UserIcon size={15} className="pp-input-icon" />
                      <Input className="pp-input" {...registerProfile('lastName')} />
                    </div>
                    {profileErrors.lastName && (
                      <p className="pp-error"><AlertCircle size={12} />{profileErrors.lastName.message}</p>
                    )}
                  </div>
                </div>

                <div className="pp-field">
                  <label className="pp-label">Email Address</label>
                  <div className="pp-input-wrap">
                    <Mail size={15} className="pp-input-icon" />
                    <Input className="pp-input" type="email" value={user.email} disabled />
                  </div>
                  <p className="pp-hint">Email address cannot be changed</p>
                </div>

                <div className="pp-field">
                  <label className="pp-label">Phone Number</label>
                  <div className="pp-input-wrap">
                    <Phone size={15} className="pp-input-icon" />
                    <Input className="pp-input" placeholder="12345678" {...registerProfile('phone')} />
                  </div>
                  {profileErrors.phone && (
                    <p className="pp-error"><AlertCircle size={12} />{profileErrors.phone.message}</p>
                  )}
                </div>

                {user.company && (
                  <div className="pp-field">
                    <label className="pp-label">Company</label>
                    <div className="pp-input-wrap">
                      <Building size={15} className="pp-input-icon" />
                      <Input className="pp-input" value={user.company.companyName} disabled />
                    </div>
                  </div>
                )}
              </div>
              <div className="pp-card-footer">
                <button type="submit" className="pp-btn pp-btn-primary" disabled={isLoading}>
                  {isLoading
                    ? <><Loader2 size={15} style={{ animation: 'spin 1s linear infinite' }} />Saving...</>
                    : <><Save size={15} />Save Changes</>
                  }
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Security Tab */}
        {activeTab === 'security' && (
          <div className="pp-card" style={{ marginBottom: 20 }}>
            <div className="pp-card-header">
              <h2>Change Password</h2>
              <p>Update your password to keep your account secure</p>
            </div>
            <form onSubmit={handlePasswordSubmit(onPasswordChange)}>
              <div className="pp-card-body" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div className="pp-field">
                  <label className="pp-label">Current Password</label>
                  <div className="pp-input-wrap">
                    <Key size={15} className="pp-input-icon" />
                    <Input className="pp-input" type="password" placeholder="Enter your current password" {...registerPassword('currentPassword')} />
                  </div>
                  {passwordErrors.currentPassword && (
                    <p className="pp-error"><AlertCircle size={12} />{passwordErrors.currentPassword.message}</p>
                  )}
                </div>

                <div className="pp-field">
                  <label className="pp-label">New Password</label>
                  <div className="pp-input-wrap">
                    <Lock size={15} className="pp-input-icon" />
                    <Input className="pp-input" type="password" placeholder="Enter new password" {...registerPassword('newPassword')} />
                  </div>
                  {passwordErrors.newPassword && (
                    <p className="pp-error"><AlertCircle size={12} />{passwordErrors.newPassword.message}</p>
                  )}
                </div>

                <div className="pp-field">
                  <label className="pp-label">Confirm New Password</label>
                  <div className="pp-input-wrap">
                    <Lock size={15} className="pp-input-icon" />
                    <Input className="pp-input" type="password" placeholder="Confirm your new password" {...registerPassword('confirmPassword')} />
                  </div>
                  {passwordErrors.confirmPassword && (
                    <p className="pp-error"><AlertCircle size={12} />{passwordErrors.confirmPassword.message}</p>
                  )}
                </div>

                <div className="pp-warning">
                  <p><strong style={{ color: '#fb923c' }}>Password requirements:</strong> Must be at least 6 characters long. After changing your password, you will be logged out automatically.</p>
                </div>
              </div>
              <div className="pp-card-footer">
                <button type="submit" className="pp-btn pp-btn-danger" disabled={isPasswordLoading}>
                  {isPasswordLoading
                    ? <><Loader2 size={15} style={{ animation: 'spin 1s linear infinite' }} />Changing...</>
                    : <><Key size={15} />Change Password</>
                  }
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Account Info */}
        <div className="pp-card">
          <div className="pp-card-header">
            <h2>Account Information</h2>
            <p>Details about your account</p>
          </div>
          <div className="pp-card-body">
            <div className="pp-info-row">
              <span className="pp-info-label">Account ID</span>
              <span className="pp-info-value" style={{ fontFamily: 'monospace', fontSize: 12, color: '#64748b' }}>#{user.id}</span>
            </div>
            <div className="pp-info-row">
              <span className="pp-info-label">Email</span>
              <span className="pp-info-value">{user.email}</span>
            </div>
            <div className="pp-info-row">
              <span className="pp-info-label">Role</span>
              <span className={`role-badge ${roleInfo.cls}`}>{roleInfo.icon}{roleInfo.label}</span>
            </div>
            {user.company && (
              <div className="pp-info-row">
                <span className="pp-info-label">Company</span>
                <span className="pp-info-value">{user.company.companyName}</span>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}

export default ProfilePage