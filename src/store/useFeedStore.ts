import { create } from 'zustand'
import type { Category, FeedItem, LanguageFilter } from '../types'
import { mockFeedItems } from '../data/mockFeed'

interface FeedState {
  items: FeedItem[]
  selectedIds: Set<string>
  activeCategory: Category
  activeLanguage: LanguageFilter
  toggleSelect: (id: string) => void
  setCategory: (cat: Category) => void
  setLanguage: (lang: LanguageFilter) => void
  clearSelected: () => void
}

export const useFeedStore = create<FeedState>((set) => ({
  items: mockFeedItems,
  selectedIds: new Set(),
  activeCategory: 'All',
  activeLanguage: 'all',
  toggleSelect: (id) =>
    set((state) => {
      const next = new Set(state.selectedIds)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return { selectedIds: next }
    }),
  setCategory: (activeCategory) => set({ activeCategory }),
  setLanguage: (activeLanguage) => set({ activeLanguage }),
  clearSelected: () => set({ selectedIds: new Set() }),
}))