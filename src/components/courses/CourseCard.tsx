import React from 'react'
import { Link } from 'react-router-dom'
import { Course } from '@/types'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Play, FileText, User, Calendar } from 'lucide-react'

interface CourseCardProps {
  course: Course
  variant?: 'grid' | 'list'
}

const CourseCard: React.FC<CourseCardProps> = ({ course, variant = 'grid' }) => {
  if (variant === 'list') {
    return (
      <Card className="hover:shadow-lg transition-all">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-48 h-32 bg-gradient-to-r from-primary-400 to-primary-600 rounded-t-lg md:rounded-l-lg md:rounded-t-none flex items-center justify-center">
            {course.contentType === 'VIDEO' ? (
              <Play className="h-8 w-8 text-white" />
            ) : (
              <FileText className="h-8 w-8 text-white" />
            )}
          </div>
          <div className="flex-1 p-4">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="secondary">{course.contentType}</Badge>
            </div>
            <h3 className="text-lg font-semibold mb-1">{course.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-2">{course.description}</p>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  {course.trainer?.firstName} {course.trainer?.lastName}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {new Date(course.createdAt).toLocaleDateString()}
                </span>
              </div>
              <Link to={`/courses/${course.id}`}>
                <Button size="sm">View Course</Button>
              </Link>
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="hover:shadow-lg transition-all hover:-translate-y-1">
      <CardHeader>
        <div className="h-40 bg-gradient-to-r from-primary-400 to-primary-600 rounded-t-lg flex items-center justify-center">
          {course.contentType === 'VIDEO' ? (
            <Play className="h-12 w-12 text-white opacity-75" />
          ) : (
            <FileText className="h-12 w-12 text-white opacity-75" />
          )}
        </div>
        <div className="mt-3">
          <Badge variant="secondary" className="mb-2">{course.contentType}</Badge>
          <CardTitle className="line-clamp-1">{course.title}</CardTitle>
          <CardDescription className="line-clamp-2 mt-1">{course.description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <User className="h-3 w-3" />
          <span>{course.trainer?.firstName} {course.trainer?.lastName}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Link to={`/courses/${course.id}`} className="w-full">
          <Button className="w-full">View Course</Button>
        </Link>
      </CardFooter>
    </Card>
  )
}

export default CourseCard