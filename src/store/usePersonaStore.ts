import { create } from 'zustand'
import type { Persona } from '../types'
import { mockPersonas } from '../data/mockPersonas'

interface PersonaState {
  personas: Persona[]
  selectedIds: string[]
  customHandle: string
  toggleSelect: (id: string) => void
  setCustomHandle: (handle: string) => void
  clearSelected: () => void
}

export const usePersonaStore = create<PersonaState>((set) => ({
  personas: mockPersonas,
  selectedIds: [],
  customHandle: '',
  toggleSelect: (id) =>
    set((state) => {
      const isSelected = state.selectedIds.includes(id)
      if (isSelected) {
        return { selectedIds: state.selectedIds.filter((i) => i !== id) }
      }
      if (state.selectedIds.length >= 3) {
        return { selectedIds: [...state.selectedIds.slice(1), id] }
      }
      return { selectedIds: [...state.selectedIds, id] }
    }),
  setCustomHandle: (customHandle) => set({ customHandle }),
  clearSelected: () => set({ selectedIds: [] }),
}))
