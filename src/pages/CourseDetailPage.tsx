import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCourseStore } from '@/stores/courseStore'
import { useAuthStore } from '@/stores/authStore'
import { useUIStore } from '@/stores/uiStore'
import { inscriptionService } from '@/services/inscriptionService'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Play, FileText, User, Building, Calendar, Lock, CheckCircle } from 'lucide-react'

const CourseDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { currentCourse, isLoading, getCourseById } = useCourseStore()
  const { user, isAuthenticated } = useAuthStore()
  const { addNotification } = useUIStore()
  const [isEnrolled, setIsEnrolled] = useState(false)
  const [enrollmentId, setEnrollmentId] = useState<number | null>(null)
  const [isEnrolling, setIsEnrolling] = useState(false)

  useEffect(() => {
    if (id) {
      getCourseById(parseInt(id))
    }
  }, [id])

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      addNotification('Please login to enroll in courses', 'error')
      navigate('/login')
      return
    }

    setIsEnrolling(true)
    try {
      const inscription = await inscriptionService.enrollInCourse(parseInt(id!))
      setIsEnrolled(true)
      setEnrollmentId(inscription.id)
      addNotification('Successfully enrolled in course!', 'success')
    } catch (error: any) {
      addNotification(error.response?.data?.error || 'Failed to enroll', 'error')
    } finally {
      setIsEnrolling(false)
    }
  }

  const handleStartQuiz = () => {
    if (enrollmentId) {
      navigate(`/quiz/${enrollmentId}`)
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Skeleton className="h-64 w-full rounded-lg" />
        <Skeleton className="h-12 w-3/4" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    )
  }

  if (!currentCourse) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Course not found</p>
        <Button onClick={() => navigate('/courses')} className="mt-4">
          Back to Courses
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl overflow-hidden">
        <div className="p-8 text-white">
          <Badge className="mb-4 bg-white/20 text-white hover:bg-white/30">
            {currentCourse.contentType === 'VIDEO' ? 'Video Course' : 'Document Course'}
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{currentCourse.title}</h1>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{currentCourse.trainer?.firstName} {currentCourse.trainer?.lastName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Building className="h-4 w-4" />
              <span>{currentCourse.company?.companyName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{new Date(currentCourse.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle>Course Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                {currentCourse.description}
              </p>
            </CardContent>
          </Card>

          {/* Content */}
          {currentCourse.contentUrl && (
            <Card>
              <CardHeader>
                <CardTitle>Course Content</CardTitle>
              </CardHeader>
              <CardContent>
                {currentCourse.contentType === 'VIDEO' ? (
                  <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                    {currentCourse.contentUrl.includes('youtube.com') || currentCourse.contentUrl.includes('youtu.be') ? (
                      <iframe
                        src={currentCourse.contentUrl.replace('watch?v=', 'embed/')}
                        className="w-full h-full rounded-lg"
                        allowFullScreen
                      />
                    ) : (
                      <div className="text-center p-8">
                        <Play className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <a href={currentCourse.contentUrl} target="_blank" rel="noopener noreferrer">
                          <Button variant="outline">Watch Video</Button>
                        </a>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center p-8 bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <a href={currentCourse.contentUrl} target="_blank" rel="noopener noreferrer">
                      <Button>Download Document</Button>
                    </a>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Enrollment Card */}
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>Enrollment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {isEnrolled ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="h-5 w-5" />
                    <span>You are enrolled in this course</span>
                  </div>
                  <Button onClick={handleStartQuiz} className="w-full">
                    Take Quiz
                  </Button>
                </div>
              ) : (
                <Button 
                  onClick={handleEnroll} 
                  disabled={isEnrolling}
                  className="w-full"
                >
                  {isEnrolling ? 'Enrolling...' : 'Enroll Now'}
                </Button>
              )}
              <p className="text-xs text-gray-500 text-center">
                Get certified upon successful completion of the quiz
              </p>
            </CardContent>
          </Card>

          {/* Info Card */}
          <Card>
            <CardHeader>
              <CardTitle>Course Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Type:</span>
                <span>{currentCourse.contentType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Created:</span>
                <span>{new Date(currentCourse.createdAt).toLocaleDateString()}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default CourseDetailPage