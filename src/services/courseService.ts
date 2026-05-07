import api from './api'
import { Course, CreateCourseRequest, Quiz } from '@/types'

export const courseService = {
  getAllCourses: async (): Promise<Course[]> => {
    const response = await api.get('/courses')
    return response.data
  },
  
  searchCourses: async (title: string): Promise<Course[]> => {
    const response = await api.get(`/courses?title=${title}`)
    return response.data
  },
  
  getCourseById: async (id: number): Promise<Course> => {
    const response = await api.get(`/courses/${id}`)
    return response.data
  },
  
  createCourse: async (data: CreateCourseRequest): Promise<Course> => {
    const response = await api.post('/courses/add', data)
    return response.data
  },
  
  updateCourse: async (id: number, data: Partial<Course>): Promise<Course> => {
    const response = await api.put(`/courses/${id}`, data)
    return response.data
  },
  
  deleteCourse: async (id: number): Promise<void> => {
    await api.delete(`/courses/${id}`)
  },
  
  getCourseQuiz: async (courseId: number): Promise<Quiz> => {
    const response = await api.get(`/courses/${courseId}/quiz`)
    return response.data
  },
}