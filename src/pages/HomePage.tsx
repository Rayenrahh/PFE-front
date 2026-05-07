import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCourseStore } from '@/stores/courseStore'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { 
  Search, Play, BookOpen, Grid3X3, List, ChevronLeft, ChevronRight, 
  Zap, Users, Clock, ArrowUpRight, Filter, X, Star, TrendingUp, 
  CheckCircle2, Award, Rocket, Brain, Target, Lightbulb, Shield,
  GraduationCap, BarChart3, Lock, Smartphone
} from 'lucide-react'

const HomePageEnhanced: React.FC = () => {
  const { courses, isLoading, fetchCourses } = useCourseStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [currentSlide, setCurrentSlide] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    fetchCourses()
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      // Handle search
    }
  }

  const featuredCourses = courses.slice(0, 6)
  
  const testimonials = [
    {
      name: 'Sarah Ahmed',
      role: 'Software Developer',
      company: 'Tech Innovations Inc.',
      image: '👩‍💻',
      rating: 5,
      text: 'Incredible platform! I learned React in just 2 weeks and landed a better job. The instructors are world-class!'
    },
    {
      name: 'Mohamed Hassan',
      role: 'Data Analyst',
      company: 'Global Analytics',
      image: '👨‍💼',
      rating: 5,
      text: 'The structured learning path and interactive quizzes helped me master data analysis. Highly recommended!'
    },
    {
      name: 'Layla Ibrahim',
      role: 'Marketing Manager',
      company: 'Creative Studio',
      image: '👩‍🎓',
      rating: 5,
      text: 'Best investment in my career! Flexible learning and real-world projects made all the difference.'
    },
  ]

  const features = [
    {
      icon: PlayCircleIcon,
      title: 'Expert-Led Courses',
      description: 'Learn from industry professionals with decades of experience',
      color: 'from-blue-600 to-cyan-600'
    },
    {
      icon: GraduationCap,
      title: 'Certified Credentials',
      description: 'Earn recognized certificates upon course completion',
      color: 'from-emerald-600 to-teal-600'
    },
    {
      icon: Brain,
      title: 'Interactive Learning',
      description: 'Engage with quizzes, projects, and real-world exercises',
      color: 'from-purple-600 to-pink-600'
    },
    {
      icon: Clock,
      title: 'Learn at Your Pace',
      description: 'Flexible scheduling that fits your lifestyle',
      color: 'from-orange-600 to-red-600'
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Connect with peers and get help from instructors',
      color: 'from-indigo-600 to-purple-600'
    },
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Advance your skills and boost your earning potential',
      color: 'from-green-600 to-emerald-600'
    },
  ]

  const stats = [
    { value: '50K+', label: 'Active Learners', icon: Users },
    { value: '500+', label: 'Expert Courses', icon: BookOpen },
    { value: '98%', label: 'Satisfaction Rate', icon: Star },
    { value: '180+', label: 'Countries Reached', icon: Globe },
  ]

  const pricingPlans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Get started with basics',
      features: [
        'Access to 5 free courses',
        'Basic community support',
        'Course certificates',
        'Limited course access'
      ],
      cta: 'Start Free',
      highlighted: false
    },
    {
      name: 'Premium',
      price: '$9.99',
      period: '/month',
      description: 'Everything you need to grow',
      features: [
        'Unlimited course access',
        'Priority support',
        'All certificates',
        'Downloadable resources',
        'Ad-free experience',
        'Mobile app access'
      ],
      cta: 'Start Premium',
      highlighted: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For teams and organizations',
      features: [
        'Team management',
        'Dedicated support',
        'Custom courses',
        'Analytics dashboard',
        'Single sign-on',
        'API access'
      ],
      cta: 'Contact Sales',
      highlighted: false
    },
  ]

  return (
    <div className="relative overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Geist:wght@300;400;500;600&display=swap');

        :root {
          --primary-gradient: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #d946ef 100%);
          --secondary-gradient: linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%);
          --dark-gradient: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
        }

        * { font-family: 'Geist', sans-serif; }
        h1, h2, h3 { font-family: 'Syne', sans-serif; font-weight: 700; }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-slide-up {
          animation: slideUp 0.8s ease-out;
        }

        .animate-slide-in-left {
          animation: slideInLeft 0.8s ease-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .gradient-text {
          background: var(--primary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .glass-effect {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .dark .glass-effect {
          background: rgba(15, 23, 42, 0.5);
          border: 1px solid rgba(148, 163, 184, 0.2);
        }

        .glow-effect {
          box-shadow: 0 0 30px rgba(99, 102, 241, 0.1);
        }

        .card-hover {
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .card-hover:hover {
          transform: translateY(-12px);
          box-shadow: 0 30px 60px rgba(99, 102, 241, 0.2);
        }

        .icon-container {
          width: 64px;
          height: 64px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%);
          border: 1px solid rgba(99, 102, 241, 0.2);
          transition: all 0.3s ease;
        }

        .card-hover:hover .icon-container {
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%);
          transform: scale(1.1) rotate(5deg);
        }

        .hero-gradient {
          background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #ec4899 100%);
          background-size: 300% 300%;
          animation: gradientShift 8s ease infinite;
        }

        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .course-card {
          animation: cardEnter 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) backwards;
        }

        @keyframes cardEnter {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .testimonial-card {
          backdrop-filter: blur(10px);
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.7) 100%);
          border: 1px solid rgba(255, 255, 255, 0.5);
        }

        .dark .testimonial-card {
          background: linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.6) 100%);
          border-color: rgba(79, 70, 229, 0.2);
        }

        .floating-animation {
          animation: floating 3s ease-in-out infinite;
        }

        @keyframes floating {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        .pricing-card {
          transition: all 0.3s ease;
          border: 2px solid transparent;
        }

        .pricing-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(99, 102, 241, 0.2);
        }

        .pricing-card.highlighted {
          border-color: #6366f1;
          transform: scale(1.05);
        }

        .gradient-border {
          background: linear-gradient(white, white) padding-box,
                      linear-gradient(135deg, #6366f1, #ec4899) border-box;
          border: 2px solid transparent;
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        {/* Animated background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-8 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center space-y-8">
            {/* Main Headline */}
            <div className={`space-y-4 ${mounted ? 'animate-fade-in' : 'opacity-0'}`}>
              <div className="inline-flex items-center justify-center px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-full border border-indigo-200 dark:border-indigo-800 backdrop-blur-xl mb-6">
                <Rocket className="h-4 w-4 mr-2 text-indigo-600 dark:text-indigo-400" />
                <span className="text-sm font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Welcome to the Future of Learning
                </span>
              </div>

              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight">
                <span className="gradient-text">Master Any Skill</span>
                <br />
                <span className="text-slate-900 dark:text-white">in Days, Not Years</span>
              </h1>

              <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
                Learn from world-class instructors, earn recognized certificates, and transform your career with our comprehensive online courses.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 ${mounted ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              <Link to="/courses">
                <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl px-8 py-4 font-bold text-lg shadow-2xl hover:shadow-3xl transition-all group">
                  <Rocket className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  Explore Courses
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" className="border-2 border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-xl px-8 py-4 font-bold text-lg">
                  Start Free
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className={`flex flex-wrap items-center justify-center gap-8 pt-12 border-t border-slate-200 dark:border-slate-800 ${mounted ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <span className="font-semibold text-slate-900 dark:text-white">4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-indigo-600" />
                <span className="font-semibold text-slate-900 dark:text-white">50K+ Students</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-emerald-600" />
                <span className="font-semibold text-slate-900 dark:text-white">Industry Recognized</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-slate-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <div 
                  key={idx}
                  className="text-center"
                  style={{ animation: `slideUp 0.6s ease-out ${idx * 0.1}s backwards` }}
                >
                  <div className="inline-flex items-center justify-center p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg mb-3">
                    <Icon className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-slate-600 dark:text-slate-400 mt-2">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-4">
              Why Choose Our Platform?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Everything you need to succeed in your learning journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div
                  key={idx}
                  className="card-hover"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="group p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-full hover:shadow-xl transition-all duration-300">
                    <div className={`icon-container mb-6 group-hover:shadow-lg bg-gradient-to-br ${feature.color}`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {feature.description}
                    </p>
                    <div className="mt-4 flex items-center text-indigo-600 dark:text-indigo-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn more <ChevronRight className="h-4 w-4 ml-2" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-indigo-50 to-transparent dark:via-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-16">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-2">
                Featured Courses
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                Discover our most popular and highest-rated courses
              </p>
            </div>
            <Link to="/courses">
              <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl px-6 py-3 font-semibold flex items-center gap-2 group">
                See All Courses
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800 h-96 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCourses.map((course, idx) => (
                <Link key={course.id} to={`/courses/${course.id}`}>
                  <div
                    className="course-card card-hover group h-full"
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    <div className="rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 h-full flex flex-col hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors">
                      {/* Course Image */}
                      <div className="relative h-48 bg-gradient-to-br from-indigo-400 to-purple-600 overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          {course.contentType === 'VIDEO' ? (
                            <div className="relative">
                              <div className="absolute inset-0 animate-pulse bg-white opacity-20 rounded-full scale-150"></div>
                              <Play className="h-16 w-16 text-white opacity-90 relative z-10" />
                            </div>
                          ) : (
                            <div className="relative">
                              <div className="absolute inset-0 animate-pulse bg-white opacity-20 rounded-full scale-150"></div>
                              <BookOpen className="h-16 w-16 text-white opacity-90 relative z-10" />
                            </div>
                          )}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        
                        {/* Badge */}
                        <div className="absolute top-4 right-4">
                          <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/90 backdrop-blur-md text-xs font-bold rounded-full text-indigo-600 shadow-lg">
                            <Zap className="h-3 w-3" />
                            {course.contentType === 'VIDEO' ? 'Video' : 'Document'}
                          </span>
                        </div>
                      </div>

                      {/* Course Info */}
                      <div className="p-6 flex flex-col h-full">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors flex-1">
                          {course.title}
                        </h3>

                        <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2 mb-4 flex-1">
                          {course.description}
                        </p>

                        {/* Footer */}
                        <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                              {course.trainer?.firstName?.charAt(0)}
                            </div>
                            <span className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                              {course.trainer?.firstName} {course.trainer?.lastName}
                            </span>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-slate-900 to-indigo-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Student Success Stories
            </h2>
            <p className="text-xl text-indigo-100">
              Join thousands of learners who've transformed their careers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="testimonial-card rounded-2xl p-8"
                style={{ animation: `slideUp 0.6s ease-out ${idx * 0.1}s backwards` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-4xl mb-2">{testimonial.image}</div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {testimonial.name}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>

                <p className="text-slate-700 dark:text-slate-300 italic">
                  "{testimonial.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Choose the plan that fits your learning goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, idx) => (
              <div
                key={idx}
                className={`pricing-card rounded-2xl ${plan.highlighted ? 'highlighted' : ''}`}
              >
                <div className={`p-8 rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 h-full flex flex-col ${plan.highlighted ? 'border-indigo-600 dark:border-indigo-600 shadow-2xl' : ''}`}>
                  {plan.highlighted && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-1 rounded-full text-xs font-bold">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                      {plan.description}
                    </p>
                  </div>

                  <div className="mb-8">
                    <div className="text-5xl font-bold text-slate-900 dark:text-white">
                      {plan.price}
                    </div>
                    {plan.period && (
                      <div className="text-slate-600 dark:text-slate-400 text-sm mt-1">
                        {plan.period}
                      </div>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700 dark:text-slate-300 text-sm">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    className={`w-full rounded-xl py-3 font-bold text-lg transition-all ${
                      plan.highlighted
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg'
                        : 'border-2 border-slate-200 dark:border-slate-800 hover:border-indigo-600 dark:hover:border-indigo-600 text-slate-900 dark:text-white'
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 hero-gradient opacity-80"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -ml-48 -mb-48"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of successful learners today and start your journey to excellence
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/courses">
              <Button className="bg-white text-indigo-600 hover:bg-slate-100 rounded-xl px-8 py-4 font-bold text-lg shadow-2xl group">
                Explore Courses
                <ArrowUpRight className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white/10 rounded-xl px-8 py-4 font-bold text-lg">
                Start Free Trial
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <section className="bg-slate-900 dark:bg-black py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold mb-4">Learn Anywhere</h3>
              <p className="text-slate-400 text-sm">Transforming education through innovative online learning</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link to="/courses" className="hover:text-white transition">Courses</Link></li>
                <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
                <li><Link to="/pricing" className="hover:text-white transition">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link to="/help" className="hover:text-white transition">Help Center</Link></li>
                <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
                <li><Link to="/faq" className="hover:text-white transition">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link to="/privacy" className="hover:text-white transition">Privacy</Link></li>
                <li><Link to="/terms" className="hover:text-white transition">Terms</Link></li>
                <li><Link to="/cookies" className="hover:text-white transition">Cookies</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <p className="text-slate-400 text-sm">&copy; 2024 Learn Anywhere. All rights reserved.</p>
              <div className="flex items-center gap-6 mt-6 md:mt-0">
                <a href="#" className="text-slate-400 hover:text-white transition">Twitter</a>
                <a href="#" className="text-slate-400 hover:text-white transition">LinkedIn</a>
                <a href="#" className="text-slate-400 hover:text-white transition">Facebook</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Helper component (fallback icons)
const PlayCircleIcon = () => <Play className="h-8 w-8" />
const Globe = () => <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>

export default HomePageEnhanced