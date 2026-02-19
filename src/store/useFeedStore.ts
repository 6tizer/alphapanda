import { create } from 'zustand'
import type { Category, FeedItem } from '../types'
import { mockFeedItems } from '../data/mockFeed'

interface FeedState {
  items: FeedItem[]
  selectedIds: Set<string>
  activeCategory: Category
  toggleSelect: (id: string) => void
  setCategory: (cat: Category) => void
  clearSelected: () => void
}

export const useFeedStore = create<FeedState>((set) => ({
  items: mockFeedItems,
  selectedIds: new Set(),
  activeCategory: 'All',
  toggleSelect: (id) =>
    set((state) => {
      const next = new Set(state.selectedIds)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return { selectedIds: next }
    }),
  setCategory: (activeCategory) => set({ activeCategory }),
  clearSelected: () => set({ selectedIds: new Set() }),
}))
