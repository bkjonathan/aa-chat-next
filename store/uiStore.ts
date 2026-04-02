import { create } from "zustand"

type CreateRoomModalType = "dm" | "group" | "channel" | null

interface UiStoreState {
  commandPaletteOpen: boolean
  notificationsPanelOpen: boolean
  membersPanelOpen: boolean
  threadPanelOpen: boolean
  threadMessageId: string | null
  createRoomModalType: CreateRoomModalType

  openCommandPalette: () => void
  closeCommandPalette: () => void
  
  toggleNotificationsPanel: () => void
  toggleMembersPanel: () => void
  
  openThreadPanel: (messageId: string) => void
  closeThreadPanel: () => void
  
  setCreateRoomModal: (type: CreateRoomModalType) => void
  closeCreateRoomModal: () => void
}

export const useUiStore = create<UiStoreState>((set) => ({
  commandPaletteOpen: false,
  notificationsPanelOpen: false,
  membersPanelOpen: false,
  threadPanelOpen: false,
  threadMessageId: null,
  createRoomModalType: null,

  openCommandPalette: () => set({ commandPaletteOpen: true }),
  closeCommandPalette: () => set({ commandPaletteOpen: false }),

  toggleNotificationsPanel: () => set((state) => ({ notificationsPanelOpen: !state.notificationsPanelOpen })),
  toggleMembersPanel: () => set((state) => ({ membersPanelOpen: !state.membersPanelOpen })),

  openThreadPanel: (messageId) => set({ threadPanelOpen: true, threadMessageId: messageId }),
  closeThreadPanel: () => set({ threadPanelOpen: false, threadMessageId: null }),

  setCreateRoomModal: (type) => set({ createRoomModalType: type }),
  closeCreateRoomModal: () => set({ createRoomModalType: null }),
}))
