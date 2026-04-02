import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useRoomStore } from "@/store/roomStore"
import type { Room, ID, RoomType } from "@/types"

// --- Fake API fetchers (Placeholders for real axios/fetch calls) ---
const fetchRooms = async (type?: RoomType): Promise<Room[]> => {
  // Replace with actual GET /rooms?type={type}
  throw new Error("Not implemented yet")
}

const fetchRoomById = async (id: ID): Promise<Room> => {
  // Replace with actual GET /rooms/:id
  throw new Error("Not implemented yet")
}

const createRoom = async (data: Partial<Room>): Promise<Room> => {
  // Replace with actual POST /rooms
  throw new Error("Not implemented yet")
}

const updateRoom = async ({ id, data }: { id: ID; data: Partial<Room> }): Promise<Room> => {
  // Replace with actual PATCH /rooms/:id
  throw new Error("Not implemented yet")
}

const archiveRoom = async (id: ID): Promise<void> => {
  // Replace with actual PATCH /rooms/:id/archive
  throw new Error("Not implemented yet")
}

const markRoomAsRead = async (id: ID): Promise<void> => {
  // Replace with actual POST /rooms/:id/read
  throw new Error("Not implemented yet")
}
// -------------------------------------------------------------------

export function useGetRooms(typeFilter?: RoomType) {
  const setRooms = useRoomStore((state) => state.setRooms)

  return useQuery({
    queryKey: ["rooms", { type: typeFilter }],
    queryFn: async () => {
      // Temporarily mock an empty array to allow UI development
      // const data = await fetchRooms(typeFilter)
      const data: Room[] = [] 
      setRooms(data)
      return data
    },
  })
}

export function useGetRoom(id: ID) {
  return useQuery({
    queryKey: ["room", id],
    queryFn: async () => {
      // const data = await fetchRoomById(id)
      return null // mock return
    },
    enabled: !!id,
  })
}

export function useCreateRoom() {
  const queryClient = useQueryClient()
  const addRoom = useRoomStore((state) => state.addRoom)
  const setActiveRoom = useRoomStore((state) => state.setActiveRoom)

  return useMutation({
    mutationFn: createRoom,
    onSuccess: (newRoom) => {
      addRoom(newRoom)
      setActiveRoom(newRoom.id)
      queryClient.invalidateQueries({ queryKey: ["rooms"] })
    },
  })
}

export function useUpdateRoom() {
  const queryClient = useQueryClient()
  const updateRoomStore = useRoomStore((state) => state.updateRoom)

  return useMutation({
    mutationFn: updateRoom,
    onSuccess: (updatedRoom) => {
      updateRoomStore(updatedRoom)
      queryClient.invalidateQueries({ queryKey: ["rooms"] })
      queryClient.invalidateQueries({ queryKey: ["room", updatedRoom.id] })
    },
  })
}

export function useArchiveRoom() {
  const queryClient = useQueryClient()
  const removeRoom = useRoomStore((state) => state.removeRoom)

  return useMutation({
    mutationFn: archiveRoom,
    onSuccess: (_, archivedId) => {
      removeRoom(archivedId)
      queryClient.invalidateQueries({ queryKey: ["rooms"] })
    },
  })
}

export function useMarkRoomAsRead() {
  return useMutation({
    mutationFn: markRoomAsRead,
  })
}
