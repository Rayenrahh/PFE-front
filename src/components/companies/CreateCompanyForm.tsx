import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'

interface CreateCompanyFormProps {
  open: boolean
  onClose: () => void
  onSubmit: (data: any) => void
  isLoading?: boolean
}

const CreateCompanyForm: React.FC<CreateCompanyFormProps> = ({ open, onClose, onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    companyName: '',
    companyAddress: '',
    companyDescription: '',
    companyEmail: '',
    companyFax: '',
    statue: 'Active',
    companyLogo: 'https://via.placeholder.com/150'  // Default value
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create New Company</DialogTitle>
          <DialogDescription>
            Fill in the company details. An admin account will be created automatically.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Company Name *</Label>
                <Input
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Company Email *</Label>
                <Input
                  type="email"
                  value={formData.companyEmail}
                  onChange={(e) => setFormData({ ...formData, companyEmail: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Company Address *</Label>
              <Input
                value={formData.companyAddress}
                onChange={(e) => setFormData({ ...formData, companyAddress: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Company Description *</Label>
              <Textarea
                value={formData.companyDescription}
                onChange={(e) => setFormData({ ...formData, companyDescription: e.target.value })}
                rows={3}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Company Fax * (8 digits)</Label>
                <Input
                  value={formData.companyFax}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '').slice(0, 8)
                    setFormData({ ...formData, companyFax: value })
                  }}
                  placeholder="12345678"
                  pattern="[0-9]{8}"
                  maxLength={8}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Company Logo URL *</Label>
                <Input
                  value={formData.companyLogo}
                  onChange={(e) => setFormData({ ...formData, companyLogo: e.target.value })}
                  placeholder="https://example.com/logo.png"
                  required
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Creating...' : 'Create Company'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default CreateCompanyForm