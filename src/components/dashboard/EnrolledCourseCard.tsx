import React from 'react'
import { Link } from 'react-router-dom'
import { Inscription } from '@/types'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Play, FileText, ChevronRight } from 'lucide-react'

interface EnrolledCourseCardProps {
  enrollment: Inscription
}

const EnrolledCourseCard: React.FC<EnrolledCourseCardProps> = ({ enrollment }) => {
  const getStatusBadge = () => {
    switch (enrollment.status) {
      case 'COMPLETED':
        return <Badge className="bg-green-500">Completed</Badge>
      case 'FAILED':
        return <Badge className="bg-red-500">Failed</Badge>
      default:
        return <Badge className="bg-yellow-500">In Progress</Badge>
    }
  }

  const getScore = () => {
    if (enrollment.score > 0) {
      return (enrollment.score / 10) * 100
    }
    return 0
  }

  return (
    <Card className="hover:shadow-lg transition-all">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-4">
        <div className="flex-1 mb-3 md:mb-0">
          <div className="flex items-center gap-2 mb-1">
            {enrollment.course.contentType === 'VIDEO' ? (
              <Play className="h-4 w-4 text-primary-500" />
            ) : (
              <FileText className="h-4 w-4 text-primary-500" />
            )}
            <h3 className="font-semibold">{enrollment.course.title}</h3>
            {getStatusBadge()}
          </div>
          <p className="text-sm text-gray-500 line-clamp-1">
            {enrollment.course.description}
          </p>
          {enrollment.score > 0 && (
            <div className="mt-2">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Quiz Score</span>
                <span>{enrollment.score}/10</span>
              </div>
              <Progress value={getScore()} className="h-1" />
            </div>
          )}
        </div>
        <div className="flex gap-2">
          {enrollment.status === 'COMPLETED' ? (
            <Button variant="outline" size="sm" asChild>
              <Link to="/certificates">View Certificate</Link>
            </Button>
          ) : enrollment.status === 'FAILED' ? (
            <Button variant="outline" size="sm" asChild>
              <Link to={`/courses/${enrollment.course.id}`}>Retake Quiz</Link>
            </Button>
          ) : (
            <Button size="sm" asChild>
              <Link to={`/courses/${enrollment.course.id}`}>
                Continue <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}

export default EnrolledCourseCard