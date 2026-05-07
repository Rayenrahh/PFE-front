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
import { Loader2, User, Mail, Phone, Lock, CheckCircle2, ArrowRight } from 'lucide-react'

const registerSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^[0-9]{8}$/, 'Phone must be exactly 8 digits'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(6, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

type RegisterFormData = z.infer<typeof registerSchema>

const RegisterPage: React.FC = () => {
  const navigate = useNavigate()
  const { register: registerUser } = useAuthStore()
  const { addNotification } = useUIStore()
  const [isLoading, setIsLoading] = useState(false)
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })
  
  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true)
    try {
      const registerData = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        password: data.password,
        role: 'ROLE_USER',
      }
      
      await registerUser(registerData)
      addNotification('Registration successful! Please login.', 'success')
      navigate('/login')
    } catch (error: any) {
      addNotification(error.response?.data?.error || 'Registration failed', 'error')
    } finally {
      setIsLoading(false)
    }
  }
  
  const benefits = [
    { icon: '📚', text: 'Access all courses' },
    { icon: '🏆', text: 'Earn certificates' },
    { icon: '📊', text: 'Track progress' },
  ]
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Animated background gradient orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      <div className="w-full max-w-2xl z-10">
        {/* Logo/Brand area */}
        <div className={`text-center mb-8 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 mb-4 mx-auto">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Join Learn Anywhere</h1>
          <p className="text-slate-600 dark:text-slate-400">Start learning from world-class instructors today</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Benefits column (hidden on mobile) */}
          <div className={`hidden lg:flex flex-col space-y-6 transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
            <div className="space-y-4">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="text-2xl mt-0.5">{benefit.icon}</div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white text-sm">{benefit.text}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 p-4 rounded-xl border border-blue-100 dark:border-blue-800/50">
              <p className="text-xs text-blue-900 dark:text-blue-100 leading-relaxed">
                <span className="font-semibold">Tip:</span> Choose a strong password with numbers and special characters for better security.
              </p>
            </div>
          </div>

          {/* Form column */}
          <div className={`lg:col-span-2 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/50 p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name fields */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2.5">
                    <Label htmlFor="firstName" className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      First Name
                    </Label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5 transition-colors group-focus-within:text-green-500" />
                      <Input
                        id="firstName"
                        placeholder="John"
                        className="pl-12 h-11 rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-800/50 focus:border-green-400 focus:ring-green-400/20 transition-all text-slate-900 dark:text-white placeholder:text-slate-400"
                        {...register('firstName')}
                      />
                    </div>
                    {errors.firstName && (
                      <p className="text-sm text-red-500 font-medium flex items-center gap-1">
                        <span className="inline-block w-1 h-1 bg-red-500 rounded-full"></span>
                        {errors.firstName.message}
                      </p>
                    )}
                  </div>
                  
                  <div className="space-y-2.5">
                    <Label htmlFor="lastName" className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      Last Name
                    </Label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5 transition-colors group-focus-within:text-green-500" />
                      <Input
                        id="lastName"
                        placeholder="Doe"
                        className="pl-12 h-11 rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-800/50 focus:border-green-400 focus:ring-green-400/20 transition-all text-slate-900 dark:text-white placeholder:text-slate-400"
                        {...register('lastName')}
                      />
                    </div>
                    {errors.lastName && (
                      <p className="text-sm text-red-500 font-medium flex items-center gap-1">
                        <span className="inline-block w-1 h-1 bg-red-500 rounded-full"></span>
                        {errors.lastName.message}
                      </p>
                    )}
                  </div>
                </div>
                
                {/* Email field */}
                <div className="space-y-2.5">
                  <Label htmlFor="email" className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    Email Address
                  </Label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5 transition-colors group-focus-within:text-green-500" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className="pl-12 h-11 rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-800/50 focus:border-green-400 focus:ring-green-400/20 transition-all text-slate-900 dark:text-white placeholder:text-slate-400"
                      {...register('email')}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-sm text-red-500 font-medium flex items-center gap-1">
                      <span className="inline-block w-1 h-1 bg-red-500 rounded-full"></span>
                      {errors.email.message}
                    </p>
                  )}
                </div>
                
                {/* Phone field */}
                <div className="space-y-2.5">
                  <Label htmlFor="phone" className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    Phone Number (8 digits)
                  </Label>
                  <div className="relative group">
                    <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5 transition-colors group-focus-within:text-green-500" />
                    <Input
                      id="phone"
                      placeholder="12345678"
                      className="pl-12 h-11 rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-800/50 focus:border-green-400 focus:ring-green-400/20 transition-all text-slate-900 dark:text-white placeholder:text-slate-400"
                      {...register('phone')}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-sm text-red-500 font-medium flex items-center gap-1">
                      <span className="inline-block w-1 h-1 bg-red-500 rounded-full"></span>
                      {errors.phone.message}
                    </p>
                  )}
                </div>
                
                {/* Password fields */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2.5">
                    <Label htmlFor="password" className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      Password
                    </Label>
                    <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5 transition-colors group-focus-within:text-green-500" />
                      <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        className="pl-12 h-11 rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-800/50 focus:border-green-400 focus:ring-green-400/20 transition-all text-slate-900 dark:text-white placeholder:text-slate-400"
                        {...register('password')}
                      />
                    </div>
                    {errors.password && (
                      <p className="text-sm text-red-500 font-medium flex items-center gap-1">
                        <span className="inline-block w-1 h-1 bg-red-500 rounded-full"></span>
                        {errors.password.message}
                      </p>
                    )}
                  </div>
                  
                  <div className="space-y-2.5">
                    <Label htmlFor="confirmPassword" className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      Confirm Password
                    </Label>
                    <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5 transition-colors group-focus-within:text-green-500" />
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="••••••••"
                        className="pl-12 h-11 rounded-lg border-slate-200 dark:border-slate-700 dark:bg-slate-800/50 focus:border-green-400 focus:ring-green-400/20 transition-all text-slate-900 dark:text-white placeholder:text-slate-400"
                        {...register('confirmPassword')}
                      />
                    </div>
                    {errors.confirmPassword && (
                      <p className="text-sm text-red-500 font-medium flex items-center gap-1">
                        <span className="inline-block w-1 h-1 bg-red-500 rounded-full"></span>
                        {errors.confirmPassword.message}
                      </p>
                    )}
                  </div>
                </div>
                
                {/* Benefits info (mobile) */}
                <div className="lg:hidden bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30 p-4 rounded-xl border border-green-100 dark:border-green-800/50">
                  <p className="text-xs text-green-900 dark:text-green-100 font-medium mb-2">Your benefits:</p>
                  <div className="space-y-1.5">
                    {benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-green-600 dark:text-green-400 flex-shrink-0" />
                        <span className="text-xs text-green-900 dark:text-green-100">{benefit.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Submit button */}
                <Button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full h-12 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Creating account...</span>
                    </>
                  ) : (
                    <>
                      <span>Create Student Account</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>

                {/* Sign in link */}
                <div className="text-center">
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Already have an account?{' '}
                    <Link to="/login" className="font-semibold text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 transition-colors">
                      Sign in here
                    </Link>
                  </p>
                </div>
              </form>
            </div>

            {/* Footer note */}
            <div className={`text-center mt-6 transition-all duration-700 delay-100 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
              <p className="text-xs text-slate-500 dark:text-slate-500">
                By creating an account, you agree to our{' '}
                <Link to="/terms" className="underline hover:text-slate-700 dark:hover:text-slate-300 transition-colors">
                  Terms of Service
                </Link>
                {' '}and{' '}
                <Link to="/privacy" className="underline hover:text-slate-700 dark:hover:text-slate-300 transition-colors">
                  Privacy Policy
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage