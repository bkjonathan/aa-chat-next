import { infiniteQueryOptions } from "@tanstack/react-query"

import { api } from "@/lib/api"
import type { Message, PaginatedResponse } from "@/types"

export const messageKeys = {
  all:     () => ["messages"] as const,
  room:    (roomId: string) => [...messageKeys.all(), "room", roomId] as const,
  pinned:  (roomId: string) => [...messageKeys.all(), "pinned", roomId] as const,
  thread:  (messageId: string) => [...messageKeys.all(), "thread", messageId] as const,
}

export const roomMessagesQuery = (roomId: string) =>
  infiniteQueryOptions({
    queryKey:         messageKeys.room(roomId),
    queryFn:          async ({ pageParam }) => {
      const { data } = await api.get<PaginatedResponse<Message>>(
        `/rooms/${roomId}/messages`,
        { params: { cursor: pageParam, limit: 50 } },
      )
      return data
    },
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? lastPage.data[0]?.id : undefined,
    enabled: !!roomId,
  })
