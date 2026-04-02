"use client"

import { useCallback, useRef, useState } from "react"

import { socketEmit } from "@/lib/socket"
import type { Message } from "@/types"

interface MessageInputProps {
  roomId:    string
  replyTo?:  Message | null
  onSend:    (content: string, parentId?: string) => void
  onCancelReply?: () => void
}

export function MessageInput({
  roomId,
  replyTo,
  onSend,
  onCancelReply,
}: MessageInputProps) {
  const [value, setValue] = useState("")
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isTyping    = useRef(false)

  const handleTyping = useCallback(() => {
    if (!isTyping.current) {
      socketEmit("typing:start", { roomId })
      isTyping.current = true
    }
    if (typingTimer.current) clearTimeout(typingTimer.current)
    typingTimer.current = setTimeout(() => {
      socketEmit("typing:stop", { roomId })
      isTyping.current = false
    }, 2_000)
  }, [roomId])

  const handleSubmit = useCallback(() => {
    const trimmed = value.trim()
    if (!trimmed) return
    onSend(trimmed, replyTo?.id)
    setValue("")
    if (typingTimer.current) clearTimeout(typingTimer.current)
    socketEmit("typing:stop", { roomId })
    isTyping.current = false
  }, [value, replyTo, onSend, roomId])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault()
        handleSubmit()
      }
    },
    [handleSubmit],
  )

  return (
    <div className="flex flex-col gap-1 p-3">
      {replyTo && (
        <div className="flex items-center gap-2 rounded-xl glass px-3 py-1.5 text-xs text-muted-foreground">
          <span className="flex-1 truncate">
            Replying to <strong>{replyTo.sender.displayName}</strong>:{" "}
            {replyTo.content.slice(0, 60)}
          </span>
          <button
            onClick={onCancelReply}
            className="shrink-0 text-muted-foreground hover:text-foreground"
          >
            ✕
          </button>
        </div>
      )}

      <div className="flex items-end gap-2">
        <textarea
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            handleTyping()
          }}
          onKeyDown={handleKeyDown}
          placeholder="Message…"
          rows={1}
          className="max-h-40 flex-1 resize-none rounded-2xl glass px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent-500/50"
          style={{ scrollbarWidth: "thin" }}
        />
        <button
          onClick={handleSubmit}
          disabled={!value.trim()}
          className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent-500 text-white transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          ↑
        </button>
      </div>
    </div>
  )
}
