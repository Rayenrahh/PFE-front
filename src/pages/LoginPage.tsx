import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuthStore } from '@/stores/authStore'
import { useUIStore } from '@/stores/uiStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Loader2, Mail, Lock, ArrowRight, Eye, EyeOff, CheckCircle2, 
  AlertCircle, Zap, Shield, Rocket, Users, Award, TrendingUp,
  Chrome, Github, Apple
} from 'lucide-react'

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional()
})

type LoginFormData = z.infer<typeof loginSchema>

const LoginPageEnhanced: React.FC = () => {
  const navigate = useNavigate()
  const { login } = useAuthStore()
  const { addNotification } = useUIStore()
  const [isLoading, setIsLoading] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [capsLockOn, setCapsLockOn] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur'
  })

  const email = watch('email')
  const password = watch('password')

  const handleCapsLock = (e: React.KeyboardEvent<HTMLInputElement>) => {
    setCapsLockOn(e.getModifierState('CapsLock'))
  }

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true)
    try {
      await login(data)
      addNotification('Login successful! Welcome back.', 'success')
      navigate('/dashboard')
    } catch (error: any) {
      addNotification(error.response?.data?.error || 'Login failed. Please check your credentials.', 'error')
    } finally {
      setIsLoading(false)
    }
  }

  const benefits = [
    { icon: '📚', text: 'Access all courses', color: 'text-blue-600' },
    { icon: '🏆', text: 'Earn certificates', color: 'text-amber-600' },
    { icon: '📊', text: 'Track progress', color: 'text-emerald-600' },
  ]

  const features = [
    { icon: Users, text: '50K+ Active Learners', color: 'from-blue-600 to-cyan-600' },
    { icon: Award, text: 'Industry Recognized', color: 'from-purple-600 to-pink-600' },
    { icon: TrendingUp, text: 'Career Growth', color: 'from-emerald-600 to-teal-600' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Geist:wght@300;400;500;600&display=swap');

        * { font-family: 'Geist', sans-serif; }
        h1, h2, h3, h4, h5, h6 { font-family: 'Syne', sans-serif; font-weight: 700; }

        .gradient-text {
          background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .glass-effect {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          box-shadow: 0 8px 32px rgba(31, 38, 135, 0.1);
        }

        .dark .glass-effect {
          background: rgba(30, 41, 59, 0.7);
          border-color: rgba(79, 70, 229, 0.2);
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

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-slide-in-left {
          animation: slideInLeft 0.8s ease-out;
        }

        .animate-slide-in-right {
          animation: slideInRight 0.8s ease-out;
        }

        .floating-animation {
          animation: floating 3s ease-in-out infinite;
        }

        @keyframes floating {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        .input-focus {
          transition: all 0.3s ease;
        }

        .input-focus:focus-within {
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
          border-color: #6366f1;
        }

        .form-input {
          transition: all 0.3s ease;
        }

        .form-input:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .form-input.error {
          border-color: #ef4444;
        }

        .form-input.error:focus {
          box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
        }

        .social-button {
          transition: all 0.3s ease;
          border: 2px solid rgba(99, 102, 241, 0.2);
        }

        .social-button:hover {
          border-color: #6366f1;
          background-color: rgba(99, 102, 241, 0.05);
        }

        .feature-card {
          animation: fadeIn 0.8s ease-out backwards;
        }

        .checkbox-custom {
          accent-color: #6366f1;
        }
      `}</style>

      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>

      <div className="w-full max-w-7xl z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Benefits & Features */}
          <div className={`hidden lg:block space-y-8 ${mounted ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <div>
              <div className="inline-flex items-center justify-center px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-full border border-indigo-200 dark:border-indigo-800 backdrop-blur-xl mb-6">
                <Zap className="h-4 w-4 mr-2 text-indigo-600 dark:text-indigo-400" />
                <span className="text-sm font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Join the Learning Revolution
                </span>
              </div>

              <h1 className="text-6xl font-bold leading-tight mb-4">
                <span className="gradient-text">Welcome</span>
                <br />
                <span className="text-slate-900 dark:text-white">Back to Learning</span>
              </h1>

              <p className="text-lg text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
                Access your personalized learning dashboard and continue your journey toward excellence.
              </p>
            </div>

            {/* Quick Benefits */}
            <div className="space-y-3">
              {benefits.map((benefit, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-3"
                  style={{ animation: `fadeIn 0.8s ease-out ${0.2 + idx * 0.1}s backwards` }}
                >
                  <div className="text-2xl">{benefit.icon}</div>
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{benefit.text}</span>
                </div>
              ))}
            </div>

            {/* Feature Cards */}
            <div className="space-y-4 pt-8 border-t border-slate-200 dark:border-slate-800">
              {features.map((Feature, idx) => (
                <div
                  key={idx}
                  className="feature-card p-4 rounded-xl bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all"
                  style={{ animationDelay: `${0.4 + idx * 0.1}s` }}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${Feature.color}`}>
                      <Feature.icon className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {Feature.text}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="text-center p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/50">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">50K+</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Active Learners</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800/50">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">500+</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Courses</div>
              </div>
              <div className="text-center p-4 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50">
                <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">98%</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className={`w-full max-w-md ${mounted ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div className="glass-effect rounded-3xl shadow-2xl p-8 md:p-10">
              {/* Logo/Brand */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 mb-4 mx-auto shadow-lg">
                  <Rocket className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  Sign In
                </h2>
                <p className="text-slate-600 dark:text-slate-400">
                  Continue your learning journey
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Email Field */}
                <div className="space-y-2.5">
                  <Label htmlFor="email" className="text-sm font-bold text-slate-700 dark:text-slate-200 block">
                    Email Address
                  </Label>
                  <div className="relative group input-focus">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5 group-focus-within:text-indigo-600 transition-colors" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      className={`pl-12 h-12 rounded-xl border-2 border-slate-200 dark:border-slate-700 dark:bg-slate-800/50 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 form-input ${
                        errors.email ? 'error' : ''
                      }`}
                      {...register('email')}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1 font-medium">
                      <AlertCircle className="h-4 w-4" />
                      {errors.email.message}
                    </p>
                  )}
                  {!errors.email && email && (
                    <p className="text-sm text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="h-4 w-4" />
                      Valid email address
                    </p>
                  )}
                </div>

                {/* Password Field */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-sm font-bold text-slate-700 dark:text-slate-200">
                      Password
                    </Label>
                    <Link 
                      to="/forgot-password" 
                      className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative group input-focus">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5 group-focus-within:text-indigo-600 transition-colors" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      className={`pl-12 pr-12 h-12 rounded-xl border-2 border-slate-200 dark:border-slate-700 dark:bg-slate-800/50 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 form-input ${
                        errors.password ? 'error' : ''
                      }`}
                      onKeyDown={handleCapsLock}
                      {...register('password')}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1 font-medium">
                      <AlertCircle className="h-4 w-4" />
                      {errors.password.message}
                    </p>
                  )}
                  {capsLockOn && (
                    <p className="text-sm text-amber-600 dark:text-amber-400 flex items-center gap-1">
                      <AlertCircle className="h-4 w-4" />
                      Caps Lock is on
                    </p>
                  )}
                </div>

                {/* Remember Me & Terms */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      className="checkbox-custom rounded w-4 h-4"
                      {...register('rememberMe')}
                    />
                    <span className="text-sm text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                      Remember me
                    </span>
                  </label>
                </div>

                {/* Sign In Button */}
                <Button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>

                {/* Divider */}
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 font-medium">
                      or continue with
                    </span>
                  </div>
                </div>

                {/* Social Login */}
                <div className="grid grid-cols-3 gap-3">
                  <button 
                    type="button"
                    className="social-button p-3 rounded-xl flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <Chrome className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                  </button>
                  <button 
                    type="button"
                    className="social-button p-3 rounded-xl flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <Github className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                  </button>
                  <button 
                    type="button"
                    className="social-button p-3 rounded-xl flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <Apple className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                  </button>
                </div>

                {/* Sign Up Link */}
                <p className="text-center text-slate-600 dark:text-slate-400">
                  Don't have an account?{' '}
                  <Link 
                    to="/register" 
                    className="font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                  >
                    Sign up here
                  </Link>
                </p>
              </form>
            </div>

            {/* Security Notice */}
            <div className="mt-6 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 flex items-start gap-3">
              <Shield className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-blue-700 dark:text-blue-300">
                <span className="font-semibold">Your account is secure.</span> We use industry-standard encryption to protect your data.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPageEnhanced