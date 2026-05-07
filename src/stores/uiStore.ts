import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import toast from 'react-hot-toast'

interface UIState {
  sidebarOpen: boolean
  theme: 'light' | 'dark'
  
  toggleSidebar: () => void
  toggleTheme: () => void
  addNotification: (message: string, type: 'success' | 'error' | 'info') => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarOpen: false,
      theme: 'dark',
      
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      
      toggleTheme: () => {
        set((state) => {
          const newTheme = state.theme === 'light' ? 'dark' : 'light'
          document.documentElement.classList.toggle('dark', newTheme === 'dark')
          return { theme: newTheme }
        })
      },
      
      addNotification: (message, type) => {
        if (type === 'success') toast.success(message)
        if (type === 'error') toast.error(message)
        if (type === 'info') toast(message)
      },
    }),
    {
      name: 'ui-storage',
      partialize: (state) => ({ theme: state.theme }),
    }
  )
)