import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { authService } from '@/services/authService'
import { User, LoginRequest, RegisterRequest } from '@/types'

interface AuthState {
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean

  login: (data: LoginRequest) => Promise<void>
  register: (data: RegisterRequest) => Promise<void>
  logout: () => void
  refreshAccessToken: () => Promise<string>
  fetchMe: () => Promise<void>
  updateUser: (updatedUser: User) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: true,

      login: async (data: LoginRequest) => {
        set({ isLoading: true })
        try {
          const response = await authService.login(data)

          // ✅ Save tokens to localStorage FIRST so axios interceptor finds them
          localStorage.setItem('accessToken', response.accessToken)
          localStorage.setItem('refreshToken', response.refreshToken)

          // ✅ Then update store state
          set({
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
            isAuthenticated: true,
          })

          // ✅ Now fetch user — token is already available
          await get().fetchMe()

        } catch (error: any) {
          console.error('Login error:', error.response?.data || error.message)
          set({ isLoading: false, isAuthenticated: false })
          throw error
        } finally {
          set({ isLoading: false })
        }
      },

      register: async (data: RegisterRequest) => {
        set({ isLoading: true })
        try {
          await authService.register(data)
        } catch (error: any) {
          console.error('Registration error:', error.response?.data || error.message)
          throw error
        } finally {
          set({ isLoading: false })
        }
      },

      logout: () => {
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
        })
        localStorage.removeItem('auth-storage')
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
      },

      refreshAccessToken: async () => {
        const { refreshToken } = get()
        if (!refreshToken) throw new Error('No refresh token')

        try {
          const response = await authService.refreshToken(refreshToken)
          localStorage.setItem('accessToken', response.accessToken)
          localStorage.setItem('refreshToken', response.refreshToken)
          set({
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
          })
          return response.accessToken
        } catch (error) {
          console.error('Refresh token error:', error)
          get().logout()
          throw error
        }
      },

      fetchMe: async () => {
        // ✅ Check localStorage first, then fall back to zustand state
        // This handles page reload where zustand rehydrates from storage
        // but localStorage may have been cleared
        const token = localStorage.getItem('accessToken')
          ?? get().accessToken

        if (!token) {
          set({ isLoading: false })
          return
        }

        // ✅ Ensure localStorage is always in sync with zustand state
        localStorage.setItem('accessToken', token)

        try {
          const user = await authService.getCurrentUser()
          set({ user, isAuthenticated: true, isLoading: false })
        } catch (error: any) {
          const status = error.response?.status

          if (status === 401) {
            // Token expired — try silent refresh
            try {
              await get().refreshAccessToken()
              const user = await authService.getCurrentUser()
              set({ user, isAuthenticated: true, isLoading: false })
            } catch {
              get().logout()
              set({ isLoading: false, isAuthenticated: false })
            }
          } else {
            // 404 or other error — don't log out, token may still be valid
            console.error('fetchMe error:', error.response?.data || error.message)
            set({ isLoading: false })
          }
        }
      },

      updateUser: (updatedUser: User) => {
        set({ user: updatedUser })
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)