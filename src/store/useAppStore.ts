import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Theme, Tab } from '../types'

interface AppState {
  theme: Theme
  activeTab: Tab
  setTheme: (theme: Theme) => void
  setActiveTab: (tab: Tab) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'system' as Theme,
      activeTab: 'feed' as Tab,
      setTheme: (theme: Theme) => set({ theme }),
      setActiveTab: (tab: Tab) => set({ activeTab: tab }),
    }),
    {
      name: 'alphapanda-app',
      partialize: (state) => ({ theme: state.theme }),
    }
  )
)
