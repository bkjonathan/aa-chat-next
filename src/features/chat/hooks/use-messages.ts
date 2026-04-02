"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useInfiniteQuery } from "@tanstack/react-query"

import { api } from "@/lib/api"
import type { Message } from "@/types"
import { messageKeys, roomMessagesQuery } from "../queries/message.queries"

export function useMessages(roomId: string) {
  return useInfiniteQuery(roomMessagesQuery(roomId))
}

export function useSendMessage(roomId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (payload: {
      content:   string
      type?:     Message["type"]
      parentId?: string
    }) => {
      const { data } = await api.post<Message>(
        `/rooms/${roomId}/messages`,
        payload,
      )
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: messageKeys.room(roomId) })
    },
  })
}

export function useEditMessage(roomId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ messageId, content }: { messageId: string; content: string }) => {
      const { data } = await api.patch<Message>(`/messages/${messageId}`, { content })
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: messageKeys.room(roomId) })
    },
  })
}

export function useDeleteMessage(roomId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (messageId: string) => {
      await api.delete(`/messages/${messageId}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: messageKeys.room(roomId) })
    },
  })
}

export function useToggleReaction() {
  return useMutation({
    mutationFn: async ({ messageId, emoji }: { messageId: string; emoji: string }) => {
      const { data } = await api.post(`/messages/${messageId}/reactions`, { emoji })
      return data
    },
  })
}
