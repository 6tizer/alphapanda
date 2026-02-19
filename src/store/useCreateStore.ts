import { create } from 'zustand'
import type { FeedItem, OutputType } from '../types'

interface CreateState {
  step: 1 | 2 | 3
  materials: FeedItem[]
  customText: string
  selectedPersonaIds: string[]
  outputType: OutputType
  generatedContent: string
  isGenerating: boolean
  setStep: (step: 1 | 2 | 3) => void
  setMaterials: (items: FeedItem[]) => void
  addMaterial: (item: FeedItem) => void
  removeMaterial: (id: string) => void
  setCustomText: (text: string) => void
  setSelectedPersonaIds: (ids: string[]) => void
  setOutputType: (type: OutputType) => void
  setGenerating: (v: boolean) => void
  setGeneratedContent: (content: string) => void
  reset: () => void
}

export const useCreateStore = create<CreateState>((set) => ({
  step: 1,
  materials: [],
  customText: '',
  selectedPersonaIds: [],
  outputType: 'tweet',
  generatedContent: '',
  isGenerating: false,
  setStep: (step) => set({ step }),
  setMaterials: (materials) => set({ materials }),
  addMaterial: (item) =>
    set((state) => ({
      materials: state.materials.find((m) => m.id === item.id)
        ? state.materials
        : [...state.materials, item],
    })),
  removeMaterial: (id) =>
    set((state) => ({ materials: state.materials.filter((m) => m.id !== id) })),
  setCustomText: (customText) => set({ customText }),
  setSelectedPersonaIds: (selectedPersonaIds) => set({ selectedPersonaIds }),
  setOutputType: (type) => set({ outputType: type }),
  setGenerating: (isGenerating) => set({ isGenerating }),
  setGeneratedContent: (generatedContent) => set({ generatedContent }),
  reset: () =>
    set({
      step: 1,
      materials: [],
      customText: '',
      selectedPersonaIds: [],
      outputType: 'tweet',
      generatedContent: '',
      isGenerating: false,
    }),
}))
