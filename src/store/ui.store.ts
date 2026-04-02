import { create } from "zustand"

interface UIState {
  sidebarOpen:         boolean
  memberPanelOpen:     boolean
  commandPaletteOpen:  boolean
  searchQuery:         string

  toggleSidebar:        () => void
  setSidebarOpen:       (open: boolean) => void
  toggleMemberPanel:    () => void
  setMemberPanelOpen:   (open: boolean) => void
  toggleCommandPalette: () => void
  setSearchQuery:       (query: string) => void
}

export const useUIStore = create<UIState>()((set) => ({
  sidebarOpen:         true,
  memberPanelOpen:     false,
  commandPaletteOpen:  false,
  searchQuery:         "",

  toggleSidebar:     () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarOpen:    (open) => set({ sidebarOpen: open }),
  toggleMemberPanel: () => set((s) => ({ memberPanelOpen: !s.memberPanelOpen })),
  setMemberPanelOpen:(open) => set({ memberPanelOpen: open }),
  toggleCommandPalette: () =>
    set((s) => ({ commandPaletteOpen: !s.commandPaletteOpen })),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
}))
