import { create } from 'zustand'

type AppState = {
  isTelegramReady: boolean
  setTelegramReady: (value: boolean) => void
}

export const useAppStore = create<AppState>((set) => ({
  isTelegramReady: false,
  setTelegramReady: (value) => set({ isTelegramReady: value }),
}))
