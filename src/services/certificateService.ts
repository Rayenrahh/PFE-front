import api from './api'
import { Certificate } from '@/types'

export const certificateService = {
  getMyCertificates: async (): Promise<Certificate[]> => {
    const response = await api.get('/certificates/my-certificates')
    return response.data
  },
  
  getCertificateById: async (id: number): Promise<Certificate> => {
    const response = await api.get(`/certificates/${id}`)
    return response.data
  },
  
  verifyCertificate: async (serialNumber: string): Promise<Certificate> => {
    const response = await api.get(`/certificates/verify/${serialNumber}`)
    return response.data
  },
  
  getCompanyCertificates: async (companyId: number): Promise<Certificate[]> => {
    const response = await api.get(`/certificates/company/${companyId}`)
    return response.data
  },
}