import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Course, CreateCourseRequest } from '@/types'

interface CourseFormProps {
  open: boolean
  onClose: () => void
  onSubmit: (data: CreateCourseRequest) => void
  initialData?: Course | null
  isLoading?: boolean
}

const CourseForm: React.FC<CourseFormProps> = ({ open, onClose, onSubmit, initialData, isLoading }) => {
  const [formData, setFormData] = useState<CreateCourseRequest>({
    title: '',
    description: '',
    contentUrl: '',
    contentType: 'VIDEO'
  })

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title,
        description: initialData.description,
        contentUrl: initialData.contentUrl || '',
        contentType: initialData.contentType
      })
    } else {
      setFormData({
        title: '',
        description: '',
        contentUrl: '',
        contentType: 'VIDEO'
      })
    }
  }, [initialData, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{initialData ? 'Edit Course' : 'Create New Course'}</DialogTitle>
          <DialogDescription>
            {initialData 
              ? 'Update your course information' 
              : 'Fill in the course details. AI will automatically generate quiz questions based on your description.'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Course Title *</Label>
              <Input
                id="title"
                placeholder="e.g., Advanced React Development"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Course Description *</Label>
              <Textarea
                id="description"
                placeholder="Describe what students will learn..."
                rows={5}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
              />
              {!initialData && (
                <p className="text-sm text-gray-500">
                  AI will generate 10 multiple-choice questions based on this description.
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="contentType">Content Type</Label>
              <Select
                value={formData.contentType}
                onValueChange={(value: 'VIDEO' | 'DOCUMENT') => setFormData({ ...formData, contentType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="VIDEO">Video Course</SelectItem>
                  <SelectItem value="DOCUMENT">Document / PDF Course</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="contentUrl">Content URL</Label>
              <Input
                id="contentUrl"
                placeholder="YouTube URL, Vimeo URL, or PDF link"
                value={formData.contentUrl}
                onChange={(e) => setFormData({ ...formData, contentUrl: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Saving...' : (initialData ? 'Save Changes' : 'Create Course')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default CourseForm