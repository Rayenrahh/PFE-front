import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { inscriptionService } from '@/services/inscriptionService'
import { certificateService } from '@/services/certificateService'
import { Certificate } from '@/types'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  BookOpen, Award, TrendingUp, Clock, Play, FileText, ChevronRight, Sparkles,
  ArrowRight, CheckCircle2, AlertCircle, Target, Flame, Medal, Star,
  BarChart3, Activity, Zap
} from 'lucide-react'

// ✅ Matches the flat map shape the backend actually returns
interface EnrollmentDTO {
  inscriptionId: number
  status: string
  score: number
  courseId?: number
  courseTitle?: string
  courseLevel?: string
  courseDescription?: string
  contentUrl?: string
  contentType?: string
  duration?: string
  price?: number
}

const DashboardPage: React.FC = () => {
  const { user } = useAuthStore()
  const [enrolledCourses, setEnrolledCourses] = useState<EnrollmentDTO[]>([])
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hoveredCard, setHoveredCard] = useState<string | number | null>(null)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    setIsLoading(true)
    try {
      const [enrolled, certs] = await Promise.all([
        inscriptionService.getMyCourses(),
        certificateService.getMyCertificates(),
      ])
      setEnrolledCourses(enrolled)
      setCertificates(certs)
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return (
          <Badge className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-0 shadow-lg">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Completed
          </Badge>
        )
      case 'FAILED':
        return (
          <Badge className="bg-gradient-to-r from-rose-500 to-red-600 text-white border-0 shadow-lg">
            <AlertCircle className="h-3 w-3 mr-1" />
            Need Improvement
          </Badge>
        )
      default:
        return (
          <Badge className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-0 shadow-lg animate-pulse">
            <Flame className="h-3 w-3 mr-1" />
            In Progress
          </Badge>
        )
    }
  }

  const getRoleTitle = () => {
    switch (user?.role) {
      case 'ROLE_SUPER_ADMIN': return 'Super Administrator'
      case 'ROLE_ADMIN': return 'Company Administrator'
      case 'ROLE_TRAINER': return 'Trainer'
      default: return 'Student'
    }
  }

  const getRoleGreeting = () => {
    switch (user?.role) {
      case 'ROLE_SUPER_ADMIN': return 'Manage the entire platform'
      case 'ROLE_ADMIN': return 'Manage your company and trainers'
      case 'ROLE_TRAINER': return 'Create and manage your courses'
      default: return 'Continue your learning journey'
    }
  }

  // ✅ Filter out any enrollment missing a courseId (safety guard)
  const validEnrollments = enrolledCourses.filter(e => e.courseId != null)
  const completedCount = validEnrollments.filter(c => c.status === 'COMPLETED').length
  const inProgressCount = validEnrollments.filter(c => c.status !== 'COMPLETED' && c.status !== 'FAILED').length
  const completionRate = validEnrollments.length > 0
    ? Math.round((completedCount / validEnrollments.length) * 100)
    : 0

  return (
    <div className="min-h-screen">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');
        * { font-family: 'Inter', sans-serif; }
        h1,h2,h3,h4,h5,h6 { font-family: 'Syne', sans-serif; font-weight: 700; }
        .stat-card { animation: cardSlideUp 0.6s cubic-bezier(0.34,1.56,0.64,1) backwards; }
        .course-card { animation: cardSlideUp 0.6s cubic-bezier(0.34,1.56,0.64,1) backwards; }
        @keyframes cardSlideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .stat-card:hover { transform: translateY(-8px); box-shadow: 0 20px 40px rgba(99,102,241,0.15); }
        .course-card:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,0,0,0.1); }
      `}</style>

      <div className="space-y-8 py-8">

        {/* Welcome Hero */}
        <div className="relative overflow-hidden rounded-3xl p-8 md:p-12 text-white">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-900"></div>
          <div className="absolute top-10 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-xl rounded-full border border-white/20">
                  <Zap className="h-4 w-4 text-yellow-300" />
                  <span className="text-sm font-semibold text-white/90">Welcome back</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold mb-3 leading-tight">
                  Hello, {user?.firstName}! 👋
                </h1>
                <p className="text-xl text-indigo-100 font-light">{getRoleGreeting()}</p>
              </div>
              <div className="text-6xl animate-bounce" style={{ animationDuration: '3s' }}>📚</div>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/15 backdrop-blur-xl rounded-xl border border-white/20 font-semibold text-white mb-8">
              <Star className="h-4 w-4 text-yellow-300" />
              {getRoleTitle()}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/20 hover:bg-white/15 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-indigo-100 text-sm font-medium">In Progress</p>
                  <Flame className="h-4 w-4 text-yellow-300" />
                </div>
                <p className="text-4xl font-bold text-white">{inProgressCount}</p>
                <p className="text-xs text-indigo-200 mt-2">Active courses</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/20 hover:bg-white/15 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-indigo-100 text-sm font-medium">Completed</p>
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                </div>
                <p className="text-4xl font-bold text-white">{completedCount}</p>
                <p className="text-xs text-indigo-200 mt-2">Finished courses</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/20 hover:bg-white/15 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-indigo-100 text-sm font-medium">Certificates</p>
                  <Medal className="h-4 w-4 text-amber-300" />
                </div>
                <p className="text-4xl font-bold text-white">{certificates.length}</p>
                <p className="text-xs text-indigo-200 mt-2">Achievements</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/20 hover:bg-white/15 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-indigo-100 text-sm font-medium">Success Rate</p>
                  <TrendingUp className="h-4 w-4 text-cyan-300" />
                </div>
                <p className="text-4xl font-bold text-white">{completionRate}%</p>
                <p className="text-xs text-indigo-200 mt-2">Overall progress</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Total Enrolled', value: validEnrollments.length, subtitle: 'Active learning', icon: BookOpen, color: 'from-indigo-500/20 to-purple-500/20', borderColor: 'border-indigo-500/30', iconColor: 'text-indigo-600 dark:text-indigo-400' },
            { title: 'Certificates Earned', value: certificates.length, subtitle: 'Showcase achievements', icon: Award, color: 'from-emerald-500/20 to-teal-500/20', borderColor: 'border-emerald-500/30', iconColor: 'text-emerald-600 dark:text-emerald-400' },
            { title: 'Completion Rate', value: `${completionRate}%`, subtitle: 'Keep going!', icon: BarChart3, color: 'from-purple-500/20 to-pink-500/20', borderColor: 'border-purple-500/30', iconColor: 'text-purple-600 dark:text-purple-400' },
          ].map((stat, idx) => {
            const IconComponent = stat.icon
            return (
              <div key={idx} className="stat-card group" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className={`relative rounded-2xl p-6 border ${stat.borderColor} bg-gradient-to-br ${stat.color} dark:from-slate-800/50 dark:to-slate-900/50 backdrop-blur-xl hover:border-indigo-400 transition-all duration-300 overflow-hidden h-full`}>
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className={`h-6 w-6 ${stat.iconColor}`} />
                      </div>
                      <Activity className="h-4 w-4 text-slate-400" />
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-1">{stat.title}</p>
                    <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-3">{stat.value}</h3>
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-700/50">
                      <p className="text-xs text-slate-500 font-medium">{stat.subtitle}</p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* My Courses */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                <BookOpen className="h-8 w-8 text-indigo-600" />
                My Courses
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm mt-2">Track your progress and continue learning</p>
            </div>
            {validEnrollments.length > 0 && (
              <Link to="/courses">
                <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-lg px-6 py-2 font-semibold shadow-lg hover:shadow-xl transition-all group">
                  Explore More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            )}
          </div>

          {isLoading ? (
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="rounded-2xl bg-slate-200 dark:bg-slate-800 h-32 animate-pulse" />
              ))}
            </div>
          ) : validEnrollments.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 p-12 text-center">
              <div className="mb-4 text-6xl">🎓</div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Start Your Learning Journey</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
                No courses enrolled yet. Explore our course library to find the perfect course for you.
              </p>
              <Link to="/courses">
                <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-lg px-8 py-3 font-semibold shadow-lg">
                  Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {/* ✅ Uses flat DTO fields directly — no more enrollment.course.id crash */}
              {validEnrollments.map((enrollment, idx) => (
                <Link key={enrollment.inscriptionId} to={`/courses/${enrollment.courseId}`}>
                  <div
                    className="course-card group relative rounded-2xl overflow-hidden"
                    style={{ animationDelay: `${idx * 0.05}s` }}
                    onMouseEnter={() => setHoveredCard(enrollment.inscriptionId)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div className="absolute inset-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 group-hover:border-indigo-500 transition-colors"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                    <div className="relative z-10 p-6">
                      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                        <div className="flex-1 flex gap-4">
                          <div className="flex-shrink-0 p-4 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 group-hover:scale-110 transition-transform">
                            {enrollment.contentType === 'VIDEO'
                              ? <Play className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                              : <FileText className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-2">
                              <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors line-clamp-1">
                                {enrollment.courseTitle}
                              </h3>
                              {getStatusBadge(enrollment.status)}
                            </div>

                            <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-1 mb-3">
                              {enrollment.courseDescription}
                            </p>

                            {enrollment.status === 'COMPLETED' ? (
                              <div className="flex items-center gap-2 text-sm text-emerald-600 font-semibold">
                                <CheckCircle2 className="h-4 w-4" />
                                Course completed successfully!
                              </div>
                            ) : enrollment.status === 'FAILED' ? (
                              <div className="flex items-center gap-2 text-sm text-rose-600 font-semibold">
                                <AlertCircle className="h-4 w-4" />
                                Quiz score: {enrollment.score}/10
                              </div>
                            ) : enrollment.score > 0 ? (
                              <div className="space-y-2">
                                <div className="flex justify-between items-center text-xs text-slate-600 font-medium">
                                  <span>Progress: {enrollment.score * 10}%</span>
                                  <span className="font-bold text-slate-900 dark:text-white">{enrollment.score}/10</span>
                                </div>
                                <Progress value={enrollment.score * 10} className="h-2 bg-slate-200 dark:bg-slate-700" />
                              </div>
                            ) : (
                              <div className="flex items-center gap-2 text-sm text-slate-600">
                                <Clock className="h-4 w-4" />
                                No progress yet - Start learning
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="w-full sm:w-auto">
                          <Button className={`w-full sm:w-auto rounded-lg px-6 py-2 font-semibold text-white shadow-lg transition-all ${
                            enrollment.status === 'COMPLETED'
                              ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700'
                              : enrollment.status === 'FAILED'
                              ? 'bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700'
                              : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700'
                          }`}>
                            {enrollment.status === 'COMPLETED' ? 'View Certificate' : enrollment.status === 'FAILED' ? 'Retake Quiz' : 'Continue'}
                            <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Certificates */}
        {certificates.length > 0 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3 mb-2">
                <Medal className="h-8 w-8 text-amber-600" />
                Your Achievements
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm">Recently earned certificates and recognition</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* ✅ cert.course may also be a flat object depending on certificateService */}
              {certificates
                .filter(cert => cert != null)
                .slice(0, 8)
                .map((cert, idx) => (
                  <Link key={cert.id} to="/certificates">
                    <div className="stat-card group relative rounded-2xl overflow-hidden h-full cursor-pointer" style={{ animationDelay: `${idx * 0.05}s` }}>
                      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-yellow-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 border border-amber-200/50 dark:border-amber-900/30 group-hover:border-amber-400 transition-all"></div>
                      <div className="absolute top-2 right-2 text-3xl">✨</div>

                      <div className="relative z-10 p-6 h-full flex flex-col">
                        <div className="flex-1">
                          <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-500 mb-4 group-hover:scale-110 transition-transform">
                            <Medal className="h-7 w-7 text-white" />
                          </div>
                          <h3 className="font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-amber-600 transition-colors">
                            {/* ✅ handle both nested and flat cert shapes */}
                            {(cert as any).courseTitle ?? cert.course?.title ?? 'Certificate'}
                          </h3>
                          <p className="text-xs text-slate-500">
                            Issued: {new Date(cert.issueDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="mt-4 pt-4 border-t border-amber-200/50 dark:border-amber-900/20">
                          <p className="text-xs font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1 group-hover:gap-2 transition-all">
                            View Certificate <ArrowRight className="h-3 w-3" />
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link to="/courses">
            <div className="group relative rounded-2xl overflow-hidden p-8 cursor-pointer h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500"></div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600"></div>
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-2xl font-bold text-white">Explore More</h3>
                  <BookOpen className="h-8 w-8 text-white/80" />
                </div>
                <p className="text-white/90 text-sm">Discover new courses and expand your skills</p>
              </div>
            </div>
          </Link>

          <Link to="/profile">
            <div className="group relative rounded-2xl overflow-hidden p-8 cursor-pointer h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-500"></div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-cyan-600 via-teal-600 to-emerald-600"></div>
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-2xl font-bold text-white">Your Profile</h3>
                  <Sparkles className="h-8 w-8 text-white/80" />
                </div>
                <p className="text-white/90 text-sm">Update your profile and preferences</p>
              </div>
            </div>
          </Link>
        </div>

      </div>
    </div>
  )
}

export default DashboardPage