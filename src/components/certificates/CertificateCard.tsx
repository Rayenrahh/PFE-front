import React from 'react'
import { Certificate } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Award, Calendar, Building, Download } from 'lucide-react'

interface CertificateCardProps {
  certificate: Certificate
  onDownload?: (cert: Certificate) => void
}

const CertificateCard: React.FC<CertificateCardProps> = ({ certificate, onDownload }) => {
  return (
    <Card className="hover:shadow-lg transition-all">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl">{certificate.title}</CardTitle>
            <CardDescription className="mt-1">
              {certificate.course?.title}
            </CardDescription>
          </div>
          <Badge className="bg-green-500">Verified</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Award className="h-4 w-4" />
          <span>{certificate.user?.firstName} {certificate.user?.lastName}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Building className="h-4 w-4" />
          <span>{certificate.company?.companyName}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Calendar className="h-4 w-4" />
          <span>Issued: {new Date(certificate.issueDate).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <span className="font-mono text-xs">Serial: {certificate.certificateSerialNumber}</span>
        </div>
        {onDownload && (
          <Button onClick={() => onDownload(certificate)} className="w-full mt-4">
            <Download className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

export default CertificateCard