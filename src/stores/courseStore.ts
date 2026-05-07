import { create } from 'zustand'
import { courseService } from '@/services/courseService'
import { Course, CreateCourseRequest } from '@/types'

interface CourseState {
  courses: Course[]
  currentCourse: Course | null
  searchQuery: string
  isLoading: boolean
  
  fetchCourses: () => Promise<void>
  searchCourses: (query: string) => Promise<void>
  getCourseById: (id: number) => Promise<void>
  createCourse: (data: CreateCourseRequest) => Promise<void>
  updateCourse: (id: number, data: Partial<Course>) => Promise<void>
  deleteCourse: (id: number) => Promise<void>
  setSearchQuery: (query: string) => void
}

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: [],
  currentCourse: null,
  searchQuery: '',
  isLoading: false,
  
  fetchCourses: async () => {
    set({ isLoading: true })
    try {
      const courses = await courseService.getAllCourses()
      set({ courses })
    } finally {
      set({ isLoading: false })
    }
  },
  
  searchCourses: async (query: string) => {
    set({ isLoading: true, searchQuery: query })
    try {
      const courses = await courseService.searchCourses(query)
      set({ courses })
    } finally {
      set({ isLoading: false })
    }
  },
  
  getCourseById: async (id: number) => {
    set({ isLoading: true })
    try {
      const course = await courseService.getCourseById(id)
      set({ currentCourse: course })
    } finally {
      set({ isLoading: false })
    }
  },
  
  createCourse: async (data: CreateCourseRequest) => {
    set({ isLoading: true })
    try {
      const newCourse = await courseService.createCourse(data)
      set({ courses: [newCourse, ...get().courses] })
    } finally {
      set({ isLoading: false })
    }
  },
  
  updateCourse: async (id: number, data: Partial<Course>) => {
    set({ isLoading: true })
    try {
      const updated = await courseService.updateCourse(id, data)
      set({
        courses: get().courses.map(c => c.id === id ? updated : c),
        currentCourse: updated,
      })
    } finally {
      set({ isLoading: false })
    }
  },
  
  deleteCourse: async (id: number) => {
    set({ isLoading: true })
    try {
      await courseService.deleteCourse(id)
      set({ courses: get().courses.filter(c => c.id !== id) })
    } finally {
      set({ isLoading: false })
    }
  },
  
  setSearchQuery: (query: string) => {
    set({ searchQuery: query })
  },
}))