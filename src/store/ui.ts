import { create } from 'zustand'

type UIState = {
  isAddOpen: boolean
  openAdd: () => void
  closeAdd: () => void
}

export const useUI = create<UIState>((set) => ({
  isAddOpen: false,
  openAdd: () => set({ isAddOpen: true }),
  closeAdd: () => set({ isAddOpen: false }),
}))
