"use client"

import { useEffect } from "react"
import { useQueryClient } from "@tanstack/react-query"

import { socketEmit, socketOn } from "@/lib/socket"
import { useChatStore } from "@/src/store/chat.store"
import { messageKeys } from "../queries/message.queries"

export function useSocketMessages(roomId: string) {
  const queryClient = useQueryClient()
  const { addMessage, updateMessage, deleteMessage, setTypingUsers } = useChatStore()

  useEffect(() => {
    if (!roomId) return

    socketEmit("room:join", { roomId })

    const offNew     = socketOn("message:new",     (msg) => addMessage(roomId, msg))
    const offUpdated = socketOn("message:updated",  (msg) => updateMessage(roomId, msg))
    const offDeleted = socketOn("message:deleted",  ({ messageId }) =>
      deleteMessage(roomId, messageId),
    )
    const offTyping  = socketOn("typing:users",    ({ roomId: rid, users }) => {
      if (rid === roomId) setTypingUsers(roomId, users)
    })

    // Invalidate query cache so lists stay in sync
    const offInvalidate = socketOn("message:new", () => {
      queryClient.invalidateQueries({ queryKey: messageKeys.room(roomId) })
    })

    return () => {
      socketEmit("room:leave", { roomId })
      offNew()
      offUpdated()
      offDeleted()
      offTyping()
      offInvalidate()
    }
  }, [roomId, addMessage, updateMessage, deleteMessage, setTypingUsers, queryClient])
}
