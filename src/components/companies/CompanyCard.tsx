import React from 'react'
import { Company } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Building, Mail, Phone, Calendar, Users, Edit, Trash2 } from 'lucide-react'

interface CompanyCardProps {
  company: Company
  onEdit?: (company: Company) => void
  onDelete?: (id: number) => void
  onViewTrainers?: (company: Company) => void
}

const CompanyCard: React.FC<CompanyCardProps> = ({ company, onEdit, onDelete, onViewTrainers }) => {
  return (
    <Card className="hover:shadow-lg transition-all">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl">{company.companyName}</CardTitle>
            <CardDescription>{company.companyDescription}</CardDescription>
          </div>
          <Badge variant={company.statue === 'Active' ? 'default' : 'secondary'}>
            {company.statue}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm">
          <Mail className="h-4 w-4 text-gray-500" />
          <span>{company.companyEmail}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Phone className="h-4 w-4 text-gray-500" />
          <span>{company.companyFax}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Building className="h-4 w-4 text-gray-500" />
          <span>{company.companyAddress}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="h-4 w-4 text-gray-500" />
          <span>Created: {new Date(company.createdDate).toLocaleDateString()}</span>
        </div>
        <div className="flex gap-2 mt-4">
          {onViewTrainers && (
            <Button variant="outline" size="sm" onClick={() => onViewTrainers(company)}>
              <Users className="mr-1 h-4 w-4" />
              Trainers
            </Button>
          )}
          {onEdit && (
            <Button variant="outline" size="sm" onClick={() => onEdit(company)}>
              <Edit className="mr-1 h-4 w-4" />
              Edit
            </Button>
          )}
          {onDelete && (
            <Button variant="destructive" size="sm" onClick={() => onDelete(company.id)}>
              <Trash2 className="mr-1 h-4 w-4" />
              Delete
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default CompanyCard