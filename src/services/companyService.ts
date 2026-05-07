// src/services/companyService.ts
import api from './api'

export const companyService = {
  // Récupérer toutes les entreprises
  getAllCompanies: async () => {
    const response = await api.get('/companies')
    return response.data
  },

  // Créer une entreprise
  createCompany: async (companyData: any) => {
    const response = await api.post('/companies', companyData)
    return response.data
  },

  // Mettre à jour une entreprise
  updateCompany: async (id: number, companyData: any) => {
    const response = await api.put(`/companies/${id}`, companyData)
    return response.data
  },

  // Supprimer une entreprise
  deleteCompany: async (id: number) => {
    const response = await api.delete(`/companies/${id}`)
    return response.data
  },

  // Récupérer une entreprise par ID
  getCompanyById: async (id: number) => {
    const response = await api.get(`/companies/${id}`)
    return response.data
  },

  // Ajouter un trainer à une entreprise
  addTrainerToCompany: async (companyId: number, trainerData: any) => {
    const response = await api.post(`/companies/${companyId}/trainers`, trainerData)
    return response.data
  }
}