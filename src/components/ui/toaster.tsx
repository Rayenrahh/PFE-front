import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'  // Add this import
import { useAuthStore } from '@/stores/authStore'
import Layout from '@/components/layout/Layout'

// Pages
import HomePage from '@/pages/HomePage'
import LoginPage from '@/pages/LoginPage'
import RegisterPage from '@/pages/RegisterPage'
import CoursesPage from '@/pages/CoursesPage'
import CourseDetailPage from '@/pages/CourseDetailPage'
import QuizPage from '@/pages/QuizPage'
import DashboardPage from '@/pages/DashboardPage'
import ProfilePage from '@/pages/ProfilePage'
import CertificatesPage from '@/pages/CertificatesPage'
import AdminPanel from '@/pages/AdminPanel'
import TrainerPanel from '@/pages/TrainerPanel'

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }: { children: JSX.Element; allowedRoles?: string[] }) => {
  const { isAuthenticated, user, isLoading } = useAuthStore()
  
  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  
  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />
  }
  
  return children
}

function App() {
  const { fetchMe, isLoading } = useAuthStore()
  
  useEffect(() => {
    fetchMe()
  }, [fetchMe])
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-primary-500 to-secondary">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading LMS Platform...</p>
        </div>
      </div>
    )
  }
  
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:id" element={<CourseDetailPage />} />
          <Route path="/quiz/:inscriptionId" element={
            <ProtectedRoute allowedRoles={['ROLE_USER', 'ROLE_TRAINER', 'ROLE_ADMIN', 'ROLE_SUPER_ADMIN']}>
              <QuizPage />
            </ProtectedRoute>
          } />
          <Route path="/dashboard" element={
            <ProtectedRoute allowedRoles={['ROLE_USER', 'ROLE_TRAINER', 'ROLE_ADMIN', 'ROLE_SUPER_ADMIN']}>
              <DashboardPage />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute allowedRoles={['ROLE_USER', 'ROLE_TRAINER', 'ROLE_ADMIN', 'ROLE_SUPER_ADMIN']}>
              <ProfilePage />
            </ProtectedRoute>
          } />
          <Route path="/certificates" element={
            <ProtectedRoute allowedRoles={['ROLE_USER', 'ROLE_TRAINER', 'ROLE_ADMIN', 'ROLE_SUPER_ADMIN']}>
              <CertificatesPage />
            </ProtectedRoute>
          } />
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['ROLE_ADMIN', 'ROLE_SUPER_ADMIN']}>
              <AdminPanel />
            </ProtectedRoute>
          } />
          <Route path="/trainer" element={
            <ProtectedRoute allowedRoles={['ROLE_TRAINER']}>
              <TrainerPanel />
            </ProtectedRoute>
          } />
        </Routes>
      </Layout>
      {/* Add Toaster here - it will work globally */}
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            duration: 4000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
    </Router>
  )
}

export default App