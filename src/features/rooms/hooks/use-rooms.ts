"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { api } from "@/lib/api"
import type { Room } from "@/types"
import { roomDetailQuery, roomKeys, roomListQuery } from "../queries/room.queries"

export function useRooms() {
  return useQuery(roomListQuery())
}

export function useRoom(roomId: string) {
  return useQuery(roomDetailQuery(roomId))
}

export function useCreateRoom() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (payload: {
      name:        string
      description?: string
      type:        "direct" | "group" | "channel"
      isPrivate?:  boolean
      memberIds?:  string[]
    }) => {
      const { data } = await api.post<Room>("/rooms", payload)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: roomKeys.lists() })
    },
  })
}

export function useJoinRoom() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (roomId: string) => {
      await api.post(`/rooms/${roomId}/join`)
    },
    onSuccess: (_, roomId) => {
      queryClient.invalidateQueries({ queryKey: roomKeys.detail(roomId) })
      queryClient.invalidateQueries({ queryKey: roomKeys.lists() })
    },
  })
}

export function useLeaveRoom() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (roomId: string) => {
      await api.post(`/rooms/${roomId}/leave`)
    },
    onSuccess: (_, roomId) => {
      queryClient.invalidateQueries({ queryKey: roomKeys.detail(roomId) })
      queryClient.invalidateQueries({ queryKey: roomKeys.lists() })
    },
  })
}
