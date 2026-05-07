import api from './api'
import { User } from '@/types'

export const userService = {
  getAllUsers: async (): Promise<User[]> => {
    const response = await api.get('/users/all')
    return response.data
  },
  
  deleteUser: async (userId: number): Promise<void> => {
    await api.delete(`/users/${userId}`)
  },
  
  assignUserToCompany: async (userId: number, companyId: number): Promise<void> => {
    await api.put(`/users/${userId}/assign-company/${companyId}`)
  },
}