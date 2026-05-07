import React, { useEffect, useState } from 'react'
import { certificateService } from '@/services/certificateService'
import { Certificate } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Award, Download, Search, Calendar, Building, User } from 'lucide-react'
import { useAuthStore } from '@/stores/authStore'
import { useUIStore } from '@/stores/uiStore'

const CertificatesPage: React.FC = () => {
  const { user } = useAuthStore()
  const { addNotification } = useUIStore()
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchCertificates()
  }, [])

  const fetchCertificates = async () => {
    setIsLoading(true)
    try {
      const data = await certificateService.getMyCertificates()
      setCertificates(data)
    } catch (error) {
      console.error('Failed to fetch certificates:', error)
      addNotification('Failed to load certificates', 'error')
    } finally {
      setIsLoading(false)
    }
  }

  const downloadPDF = async (certificate: Certificate) => {
    addNotification('PDF download feature coming soon!', 'info')
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">My Certificates</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Your achievements and certifications
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold">My Certificates</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Your achievements and certifications
        </p>
      </div>

      {certificates.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <Award className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">You haven't earned any certificates yet.</p>
            <Button asChild>
              <a href="/courses">Browse Courses</a>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert) => (
            <Card key={cert.id} className="hover:shadow-lg transition-all">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{cert.title}</CardTitle>
                    <CardDescription className="mt-1">
                      {cert.course.title}
                    </CardDescription>
                  </div>
                  <Badge className="bg-green-500">Verified</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <User className="h-4 w-4" />
                  <span>{cert.user.firstName} {cert.user.lastName}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Building className="h-4 w-4" />
                  <span>{cert.company?.companyName}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Calendar className="h-4 w-4" />
                  <span>Issued: {new Date(cert.issueDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Search className="h-4 w-4" />
                  <span className="font-mono text-xs">Serial: {cert.certificateSerialNumber}</span>
                </div>
                <Button onClick={() => downloadPDF(cert)} className="w-full mt-4">
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default CertificatesPage