import api from './api'
import { Inscription } from '@/types'

export const inscriptionService = {
  enrollInCourse: async (courseId: number): Promise<Inscription> => {
    const response = await api.post(`/inscriptions/enroll/${courseId}`)
    return response.data
  },
  
  submitQuiz: async (inscriptionId: number, answers: Record<number, string>): Promise<any> => {
    const response = await api.post(`/inscriptions/submit-quiz/${inscriptionId}`, answers)
    return response.data
  },
  
  getMyCourses: async (): Promise<Inscription[]> => {
    const response = await api.get('/inscriptions/my-courses')
    return response.data
  },
  
  getInscriptionById: async (id: number): Promise<Inscription> => {
    const response = await api.get(`/inscriptions/${id}`)
    return response.data
  },
}