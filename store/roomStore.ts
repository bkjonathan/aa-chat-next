import { create } from "zustand"
import type { Room, User, ID } from "@/types"

interface RoomStoreState {
  activeRoomId: ID | null
  rooms: Room[]
  dmPartners: Map<ID, User>
  
  // Actions
  setActiveRoom: (id: ID | null) => void
  setRooms: (rooms: Room[]) => void
  updateRoom: (room: Room) => void
  addRoom: (room: Room) => void
  removeRoom: (id: ID) => void
  setDmPartner: (roomId: ID, user: User) => void
  
  // Selectors
  getRoomById: (id: ID) => Room | undefined
}

export const useRoomStore = create<RoomStoreState>((set, get) => ({
  activeRoomId: null,
  rooms: [],
  dmPartners: new Map(),

  setActiveRoom: (id) => set({ activeRoomId: id }),
  
  setRooms: (rooms) => set({ rooms }),
  
  updateRoom: (updatedRoom) => set((state) => ({
    rooms: state.rooms.map((r) => r.id === updatedRoom.id ? updatedRoom : r)
  })),
  
  addRoom: (room) => set((state) => {
    if (state.rooms.some(r => r.id === room.id)) return state;
    return { rooms: [room, ...state.rooms] };
  }),
  
  removeRoom: (id) => set((state) => ({
    rooms: state.rooms.filter((r) => r.id !== id)
  })),

  setDmPartner: (roomId, user) => set((state) => {
    const nextMap = new Map(state.dmPartners)
    nextMap.set(roomId, user)
    return { dmPartners: nextMap }
  }),

  getRoomById: (id) => get().rooms.find((r) => r.id === id),
}))
