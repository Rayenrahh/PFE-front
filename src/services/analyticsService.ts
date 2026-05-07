// services/analyticsService.ts
import api from './api'
import { LearningAnalytics } from '@/types'

export const analyticsService = {
  async getLearningAnalytics(timeRange: 'week' | 'month' | 'year'): Promise<LearningAnalytics> {
    const response = await api.get(`/analytics/learning?range=${timeRange}`)
    return response.data
  }
}