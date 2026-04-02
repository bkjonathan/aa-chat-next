import { queryOptions } from "@tanstack/react-query"

import { api } from "@/lib/api"
import type { PaginatedResponse, Room, RoomWithMembers } from "@/types"

export const roomKeys = {
  all:    () => ["rooms"] as const,
  lists:  () => [...roomKeys.all(), "list"] as const,
  detail: (id: string) => [...roomKeys.all(), "detail", id] as const,
  members:(id: string) => [...roomKeys.all(), "members", id] as const,
}

export const roomListQuery = () =>
  queryOptions({
    queryKey: roomKeys.lists(),
    queryFn:  async () => {
      const { data } = await api.get<PaginatedResponse<Room>>("/rooms")
      return data
    },
  })

export const roomDetailQuery = (roomId: string) =>
  queryOptions({
    queryKey: roomKeys.detail(roomId),
    queryFn:  async () => {
      const { data } = await api.get<RoomWithMembers>(`/rooms/${roomId}`)
      return data
    },
    enabled: !!roomId,
  })
