import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { useCourseStore } from '@/stores/courseStore'
import { useUIStore } from '@/stores/uiStore'
import { Course, CreateCourseRequest } from '@/types'
import {
  Loader2, Plus, Trash2, Users, Star, TrendingUp, Activity, BookOpen,
  LayoutDashboard, BarChart3, Search, DollarSign, AlertCircle,
  RefreshCw, GraduationCap, Eye, X, CheckCircle, Zap, Trophy,
  Video, FileText, Award, Target, Menu, Calendar, ChevronRight
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, LineChart, Line, Legend
} from 'recharts'

interface CourseWithStats extends Course {
  enrolledUsers?: any[]
  trainerName?: string
  studentCount?: number
}

let toastCallbacks: ((toasts: any[]) => void) | null = null
let toastsList: any[] = []

const addToast = (type: 'success' | 'error' | 'info' | 'warning', message: string) => {
  const id = Date.now()
  toastsList.push({ id, type, message })
  toastCallbacks?.([...toastsList])
  setTimeout(() => {
    toastsList = toastsList.filter(t => t.id !== id)
    toastCallbacks?.([...toastsList])
  }, 4000)
}

const ToastContainer = () => {
  const [list, setList] = useState<any[]>([])
  useEffect(() => {
    toastCallbacks = setList
    return () => { toastCallbacks = null }
  }, [])

  if (list.length === 0) return null

  const styles = {
    success: 'bg-gradient-to-r from-emerald-600 to-green-600',
    error: 'bg-gradient-to-r from-red-600 to-rose-600',
    info: 'bg-gradient-to-r from-blue-600 to-indigo-600',
    warning: 'bg-gradient-to-r from-amber-600 to-orange-600'
  }

  return (
    <div className="fixed top-6 right-6 z-50 space-y-2">
      {list.map(t => (
        <div key={t.id} className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl text-white text-sm font-medium animate-slide-in-right ${styles[t.type]}`}>
          {t.type === 'success' && <CheckCircle size={16} />}
          {t.type === 'error' && <AlertCircle size={16} />}
          {t.type === 'info' && <Zap size={16} />}
          {t.type === 'warning' && <AlertCircle size={16} />}
          {t.message}
        </div>
      ))}
    </div>
  )
}

export default function TrainerPanel() {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const { courses, isLoading: coursesLoading, fetchCourses, createCourse, deleteCourse } = useCourseStore()
  const { addNotification } = useUIStore()

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  const [searchTerm, setSearchTerm] = useState('')
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const [dataError, setDataError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    level: 'BEGINNER' as 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED',
    contentType: 'VIDEO' as 'VIDEO' | 'DOCUMENT',
    duration: '',
    contentUrl: ''
  })

  useEffect(() => {
    const loadData = async () => {
      try {
        setDataError(null)
        await fetchCourses()
      } catch (error: any) {
        console.error('Error fetching courses:', error)
        setDataError('Failed to load courses. Please try again.')
      }
    }
    loadData()
  }, [fetchCourses, retryCount])

  // ✅ Fixed: trainer object is now included in API response
  // course.trainer.id is available because @JsonIgnoreProperties replaced @JsonBackReference
  const myCourses = useMemo(() => {
    if (!user || !courses || !Array.isArray(courses)) return []

    return courses.filter(course => {
      if (!course) return false
      const trainerId = course.trainer?.id ?? (course as any).trainerId
      return String(trainerId) === String(user.id)
    })
  }, [courses, user])

  const stats = useMemo(() => {
    let totalStudents = 0
    let totalRevenue = 0
    let totalCertificates = 0
    let totalRating = 0
    let ratedCourses = 0

    myCourses.forEach(course => {
      const studentCount = (course as any).studentCount || 0
      totalStudents += studentCount
      totalRevenue += studentCount * (course.price || 0)
      totalCertificates += (course as any).certificateCount || 0

      if (course.averageRating && course.averageRating > 0) {
        totalRating += course.averageRating
        ratedCourses++
      }
    })

    return {
      totalCourses: myCourses.length,
      totalStudents,
      totalRevenue,
      totalCertificates,
      averageRating: ratedCourses > 0 ? totalRating / ratedCourses : 0,
      activeCourses: myCourses.filter(c => (c as any).status === 'ACTIVE' || !(c as any).status).length
    }
  }, [myCourses])

  const chartData = useMemo(() => {
    if (!Array.isArray(myCourses)) return []
    return myCourses.map(course => ({
      name: course.title?.length > 15 ? course.title.slice(0, 15) + '…' : course.title || 'Untitled',
      students: (course as any).studentCount || 0,
      revenue: ((course as any).studentCount || 0) * (course.price || 0),
      price: course.price || 0
    }))
  }, [myCourses])

  const filteredCourses = useMemo(() => {
    const term = searchTerm.toLowerCase()
    return myCourses.filter(c =>
      c.title?.toLowerCase().includes(term) ||
      c.description?.toLowerCase().includes(term)
    )
  }, [myCourses, searchTerm])

  const handleCreateCourse = async () => {
    if (!formData.title?.trim() || !formData.description?.trim()) {
      addToast('error', 'Please fill in all required fields')
      return
    }

    setIsSubmitting(true)
    try {
      const payload: CreateCourseRequest = {
        title: formData.title,
        description: formData.description,
        price: formData.price ? Number(formData.price) : 0,
        level: formData.level,
        contentType: formData.contentType,
        duration: formData.duration,
        contentUrl: formData.contentUrl
      }

      await createCourse(payload)
      await fetchCourses()
      addToast('success', 'Course created successfully!')
      setIsCreateDialogOpen(false)
      setFormData({
        title: '', description: '', price: '', level: 'BEGINNER',
        contentType: 'VIDEO', duration: '', contentUrl: ''
      })
    } catch (error: any) {
      console.error('Create course error:', error)
      addToast('error', error.response?.data?.message || error.message || 'Failed to create course')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteCourse = async (id: number) => {
    if (!confirm('Are you sure you want to delete this course?')) return
    setDeletingId(id)
    try {
      await deleteCourse(id)
      await fetchCourses()
      addToast('success', 'Course deleted successfully')
    } catch (error: any) {
      console.error('Delete course error:', error)
      addToast('error', error.response?.data?.message || error.message || 'Failed to delete course')
    } finally {
      setDeletingId(null)
    }
  }

  if (coursesLoading && myCourses.length === 0) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 size={48} className="animate-spin text-indigo-500 mx-auto mb-4" />
          <p className="text-slate-400">Loading your data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/30" dir="ltr">
      <ToastContainer />

      <style>{`
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-in-right { animation: slideInRight 0.4s ease-out; }
        .animate-fade-in-up { animation: fadeInUp 0.5s ease-out forwards; }
        .glass-card {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .stat-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 25px -12px rgba(0, 0, 0, 0.3);
        }
      `}</style>

      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 h-full bg-slate-900/95 backdrop-blur-xl border-r border-white/5 z-30 transition-all duration-300 ${sidebarCollapsed ? 'w-20' : 'w-64'}`}>
        <div className="flex flex-col h-full">
          <div className="p-5 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              {!sidebarCollapsed && (
                <div>
                  <h1 className="font-bold text-white text-sm">SkillHub Pro</h1>
                  <p className="text-[10px] text-slate-500">Trainer Dashboard</p>
                </div>
              )}
            </div>
          </div>

          <nav className="flex-1 py-6 space-y-1 px-3">
            {[
              { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'courses', label: 'My Courses', icon: BookOpen },
              { id: 'analytics', label: 'Analytics', icon: BarChart3 },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-indigo-600/20 to-purple-600/20 text-indigo-400 border-l-2 border-indigo-500'
                    : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                }`}
              >
                <item.icon size={18} />
                {!sidebarCollapsed && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-white/5">
            <div className={`flex items-center gap-3 ${sidebarCollapsed && 'justify-center'}`}>
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </div>
              {!sidebarCollapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{user?.firstName} {user?.lastName}</p>
                  <p className="text-slate-500 text-xs">Trainer</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
        {/* Header */}
        <header className="sticky top-0 z-20 bg-slate-900/80 backdrop-blur-xl border-b border-white/5">
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <Menu size={20} className="text-slate-400" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-white">
                  {activeTab === 'overview' && 'Dashboard'}
                  {activeTab === 'courses' && 'My Courses'}
                  {activeTab === 'analytics' && 'Analytics'}
                </h1>
                <p className="text-slate-500 text-xs">
                  {stats.totalCourses} courses · {stats.totalStudents} students
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setRetryCount(c => c + 1)}
                className="p-2 rounded-lg hover:bg-white/5 transition-colors"
                title="Refresh data"
              >
                <RefreshCw size={18} className="text-slate-400" />
              </button>
              <button
                onClick={() => setIsCreateDialogOpen(true)}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-5 py-2 rounded-xl font-medium text-sm flex items-center gap-2"
              >
                <Plus size={16} />
                New Course
              </button>
            </div>
          </div>
        </header>

        {/* Error Banner */}
        {dataError && (
          <div className="mx-6 mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertCircle size={18} className="text-red-400" />
              <p className="text-red-300 text-sm">{dataError}</p>
            </div>
            <button
              onClick={() => setRetryCount(c => c + 1)}
              className="text-red-300 hover:text-red-200 text-sm font-medium"
            >
              Retry
            </button>
          </div>
        )}

        <div className="p-6 space-y-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fade-in-up">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="glass-card rounded-2xl p-5 stat-card">
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-xl bg-indigo-500/20">
                      <BookOpen size={18} className="text-indigo-400" />
                    </div>
                  </div>
                  <p className="text-slate-500 text-xs font-medium">Total Courses</p>
                  <p className="text-2xl font-bold text-white mt-1">{stats.totalCourses}</p>
                </div>

                <div className="glass-card rounded-2xl p-5 stat-card">
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-xl bg-purple-500/20">
                      <Users size={18} className="text-purple-400" />
                    </div>
                  </div>
                  <p className="text-slate-500 text-xs font-medium">Enrolled Students</p>
                  <p className="text-2xl font-bold text-white mt-1">{stats.totalStudents}</p>
                </div>

                <div className="glass-card rounded-2xl p-5 stat-card">
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-xl bg-emerald-500/20">
                      <DollarSign size={18} className="text-emerald-400" />
                    </div>
                  </div>
                  <p className="text-slate-500 text-xs font-medium">Total Revenue</p>
                  <p className="text-2xl font-bold text-white mt-1">${stats.totalRevenue.toLocaleString('en-US')}</p>
                </div>

                <div className="glass-card rounded-2xl p-5 stat-card">
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-xl bg-amber-500/20">
                      <Star size={18} className="text-amber-400" />
                    </div>
                  </div>
                  <p className="text-slate-500 text-xs font-medium">Average Rating</p>
                  <p className="text-2xl font-bold text-white mt-1">{stats.averageRating.toFixed(1)} / 5</p>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div className="glass-card rounded-2xl p-5">
                  <h3 className="text-white text-base font-semibold mb-4 flex items-center gap-2">
                    <Users size={18} className="text-indigo-400" />
                    Students per Course
                  </h3>
                  {chartData.length === 0 ? (
                    <div className="h-64 flex items-center justify-center text-slate-500">No data available</div>
                  ) : (
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                        <YAxis stroke="#64748b" fontSize={11} />
                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: 12 }} />
                        <Bar dataKey="students" fill="#6366f1" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>

                <div className="glass-card rounded-2xl p-5">
                  <h3 className="text-white text-base font-semibold mb-4 flex items-center gap-2">
                    <DollarSign size={18} className="text-emerald-400" />
                    Revenue per Course
                  </h3>
                  {chartData.length === 0 ? (
                    <div className="h-64 flex items-center justify-center text-slate-500">No data available</div>
                  ) : (
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                        <YAxis stroke="#64748b" fontSize={11} />
                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: 12 }} />
                        <Area type="monotone" dataKey="revenue" stroke="#10b981" fill="url(#revenueGradient)" />
                        <defs>
                          <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                            <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5">
                <h3 className="text-white text-base font-semibold mb-4 flex items-center gap-2">
                  <Trophy size={18} className="text-yellow-500" />
                  My Courses
                </h3>
                {myCourses.length === 0 ? (
                  <div className="text-center py-12">
                    <BookOpen size={48} className="mx-auto text-slate-700 mb-4" />
                    <p className="text-slate-500">You haven't created any courses yet</p>
                    <button
                      onClick={() => setIsCreateDialogOpen(true)}
                      className="mt-4 text-indigo-400 hover:text-indigo-300 text-sm"
                    >
                      Create your first course
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {myCourses.slice(0, 5).map((course) => (
                      <div key={course.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                        <div className="flex items-center gap-3 flex-1">
                          <div className="p-2 rounded-lg bg-indigo-500/20">
                            {course.contentType === 'VIDEO'
                              ? <Video size={14} className="text-indigo-400" />
                              : <FileText size={14} className="text-purple-400" />}
                          </div>
                          <div className="flex-1">
                            <p className="text-white font-medium text-sm">{course.title}</p>
                            <p className="text-slate-500 text-xs">{(course as any).studentCount || 0} students</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-emerald-400 font-bold text-sm">{course.price ? `$${course.price}` : 'Free'}</p>
                          <button
                            onClick={() => navigate(`/courses/${course.id}`)}
                            className="text-slate-500 hover:text-white text-xs flex items-center gap-1"
                          >
                            View <ChevronRight size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Courses Tab */}
          {activeTab === 'courses' && (
            <div className="space-y-5 animate-fade-in-up">
              <div className="relative max-w-md">
                <Search size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-800/50 border border-white/10 rounded-xl py-3 pr-11 pl-4 text-white text-sm placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              {filteredCourses.length === 0 ? (
                <div className="text-center py-20 glass-card rounded-2xl">
                  <BookOpen size={48} className="mx-auto text-slate-700 mb-4" />
                  <p className="text-slate-500">{searchTerm ? 'No courses found' : 'No courses yet'}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredCourses.map((course) => (
                    <div key={course.id} className="glass-card rounded-2xl p-5 hover:border-indigo-500/30 transition-all group">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="p-2 rounded-lg bg-indigo-500/20">
                            {course.contentType === 'VIDEO'
                              ? <Video size={16} className="text-indigo-400" />
                              : <FileText size={16} className="text-purple-400" />}
                          </div>
                          <span className={`text-[10px] px-2 py-0.5 rounded-lg ${
                            course.level === 'BEGINNER' ? 'bg-emerald-500/20 text-emerald-400' :
                            course.level === 'INTERMEDIATE' ? 'bg-amber-500/20 text-amber-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {course.level === 'BEGINNER' ? 'Beginner' : course.level === 'INTERMEDIATE' ? 'Intermediate' : 'Advanced'}
                          </span>
                        </div>
                        <button
                          onClick={() => handleDeleteCourse(course.id)}
                          disabled={deletingId === course.id}
                          className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors"
                        >
                          {deletingId === course.id
                            ? <Loader2 size={14} className="animate-spin text-red-400" />
                            : <Trash2 size={14} className="text-slate-500 hover:text-red-400" />}
                        </button>
                      </div>

                      <h3 className="text-white font-semibold text-sm mb-2 line-clamp-2">{course.title}</h3>
                      <p className="text-slate-500 text-xs line-clamp-2 mb-3">{course.description}</p>

                      <div className="flex items-center justify-between pt-3 border-t border-white/5">
                        <div className="flex items-center gap-2">
                          <Users size={12} className="text-slate-500" />
                          <span className="text-slate-400 text-xs">{(course as any).studentCount || 0}</span>
                          {course.averageRating && course.averageRating > 0 && (
                            <>
                              <Star size={12} className="text-yellow-500" />
                              <span className="text-slate-400 text-xs">{course.averageRating.toFixed(1)}</span>
                            </>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="text-emerald-400 font-bold text-sm">{course.price ? `$${course.price}` : 'Free'}</p>
                          <button
                            onClick={() => navigate(`/courses/${course.id}`)}
                            className="text-slate-500 hover:text-indigo-400 text-xs"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <div className="space-y-6 animate-fade-in-up">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="glass-card rounded-2xl p-5">
                  <div className="p-2 rounded-xl bg-purple-500/20 inline-block mb-3">
                    <Award size={16} className="text-purple-400" />
                  </div>
                  <p className="text-2xl font-bold text-white">{stats.totalCertificates}</p>
                  <p className="text-slate-400 text-sm">Certificates Issued</p>
                </div>

                <div className="glass-card rounded-2xl p-5">
                  <div className="p-2 rounded-xl bg-emerald-500/20 inline-block mb-3">
                    <Target size={16} className="text-emerald-400" />
                  </div>
                  <p className="text-2xl font-bold text-white">
                    {stats.totalStudents > 0 ? Math.round((stats.totalCertificates / stats.totalStudents) * 100) : 0}%
                  </p>
                  <p className="text-slate-400 text-sm">Completion Rate</p>
                </div>

                <div className="glass-card rounded-2xl p-5">
                  <div className="p-2 rounded-xl bg-indigo-500/20 inline-block mb-3">
                    <TrendingUp size={16} className="text-indigo-400" />
                  </div>
                  <p className="text-2xl font-bold text-white">
                    {stats.totalCourses > 0 ? (stats.totalStudents / stats.totalCourses).toFixed(1) : 0}
                  </p>
                  <p className="text-slate-400 text-sm">Students per Course (avg)</p>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5">
                <h3 className="text-white text-base font-semibold mb-4">Course Performance</h3>
                {chartData.length === 0 ? (
                  <div className="h-64 flex items-center justify-center text-slate-500">No data available</div>
                ) : (
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                      <YAxis yAxisId="left" stroke="#64748b" fontSize={11} />
                      <YAxis yAxisId="right" orientation="right" stroke="#64748b" fontSize={11} />
                      <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: 12 }} />
                      <Legend />
                      <Line yAxisId="left" type="monotone" dataKey="students" stroke="#6366f1" name="Students" strokeWidth={2} />
                      <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#10b981" name="Revenue ($)" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Create Course Dialog */}
      {isCreateDialogOpen && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && setIsCreateDialogOpen(false)}
        >
          <div className="bg-slate-900 rounded-2xl w-full max-w-lg border border-white/10 shadow-2xl animate-fade-in-up">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600">
                    <Plus size={18} className="text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-white">New Course</h2>
                </div>
                <button onClick={() => setIsCreateDialogOpen(false)} className="p-2 rounded-lg hover:bg-white/10">
                  <X size={18} className="text-slate-500" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-slate-400 text-sm font-medium mb-1">Course Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Advanced React"
                  className="w-full bg-slate-800 border border-white/10 rounded-xl p-3 text-white text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-sm font-medium mb-1">Description *</label>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the course content..."
                  className="w-full bg-slate-800 border border-white/10 rounded-xl p-3 text-white text-sm focus:border-indigo-500 focus:outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-sm font-medium mb-1">Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="0.00"
                    className="w-full bg-slate-800 border border-white/10 rounded-xl p-3 text-white text-sm focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-sm font-medium mb-1">Level</label>
                  <select
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value as any })}
                    className="w-full bg-slate-800 border border-white/10 rounded-xl p-3 text-white text-sm focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="BEGINNER">Beginner</option>
                    <option value="INTERMEDIATE">Intermediate</option>
                    <option value="ADVANCED">Advanced</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-sm font-medium mb-1">Content Type</label>
                  <select
                    value={formData.contentType}
                    onChange={(e) => setFormData({ ...formData, contentType: e.target.value as any })}
                    className="w-full bg-slate-800 border border-white/10 rounded-xl p-3 text-white text-sm focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="VIDEO">Video</option>
                    <option value="DOCUMENT">PDF Document</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 text-sm font-medium mb-1">Duration</label>
                  <input
                    type="text"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    placeholder="e.g., 10 hours"
                    className="w-full bg-slate-800 border border-white/10 rounded-xl p-3 text-white text-sm focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-sm font-medium mb-1">Content URL</label>
                <input
                  type="url"
                  value={formData.contentUrl}
                  onChange={(e) => setFormData({ ...formData, contentUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-slate-800 border border-white/10 rounded-xl p-3 text-white text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="p-6 border-t border-white/10 flex gap-3">
              <button
                onClick={handleCreateCourse}
                disabled={isSubmitting}
                className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-3 rounded-xl transition-all disabled:opacity-50"
              >
                {isSubmitting ? <Loader2 size={16} className="animate-spin mx-auto" /> : 'Create Course'}
              </button>
              <button
                onClick={() => setIsCreateDialogOpen(false)}
                className="px-6 py-3 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}