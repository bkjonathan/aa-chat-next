"use client"

import { motion } from "framer-motion"

import { cn, formatTime, getGradient, getInitials, truncate } from "@/lib/utils"
import type { Message } from "@/types"

interface MessageItemProps {
  message:    Message
  isOwn:      boolean
  showSender: boolean
  onReply?:   (message: Message) => void
  onReact?:   (message: Message) => void
}

export function MessageItem({
  message,
  isOwn,
  showSender,
  onReply,
  onReact,
}: MessageItemProps) {
  const gradient = getGradient(message.sender.id)

  if (message.isDeleted) {
    return (
      <div className="flex items-center gap-2 px-4 py-1 text-xs text-muted-foreground italic">
        <span>Message deleted</span>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.15 }}
      className={cn("group flex gap-3 px-4 py-1 hover:bg-bg-surface", isOwn && "flex-row-reverse")}
    >
      {/* Avatar */}
      {showSender && (
        <div
          className={cn(
            "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white",
            gradient,
          )}
        >
          {message.sender.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={message.sender.avatarUrl}
              alt={message.sender.displayName}
              className="h-full w-full rounded-full object-cover"
            />
          ) : (
            getInitials(message.sender.displayName)
          )}
        </div>
      )}
      {!showSender && <div className="w-8 flex-shrink-0" />}

      {/* Bubble */}
      <div className={cn("flex max-w-[70%] flex-col gap-0.5", isOwn && "items-end")}>
        {showSender && !isOwn && (
          <span className="text-xs font-medium text-muted-foreground">
            {truncate(message.sender.displayName, 24)}
          </span>
        )}

        <div
          className={cn(
            "rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
            isOwn
              ? "rounded-tr-sm bg-accent-600 text-white"
              : "rounded-tl-sm glass text-foreground",
          )}
        >
          {message.parent && (
            <div className="mb-1.5 rounded-lg border-l-2 border-accent-400 pl-2 text-xs text-muted-foreground">
              {truncate(message.parent.content, 60)}
            </div>
          )}
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] text-muted-foreground">
            {formatTime(message.createdAt)}
            {message.isEdited && " · edited"}
          </span>

          {/* Reactions */}
          {message.reactions.length > 0 && (
            <div className="flex gap-1">
              {Object.entries(
                message.reactions.reduce<Record<string, number>>((acc, r) => {
                  acc[r.emoji] = (acc[r.emoji] ?? 0) + 1
                  return acc
                }, {}),
              ).map(([emoji, count]) => (
                <button
                  key={emoji}
                  onClick={() => onReact?.(message)}
                  className="flex items-center gap-0.5 rounded-full glass px-1.5 py-0.5 text-xs transition-opacity hover:opacity-80"
                >
                  <span>{emoji}</span>
                  <span className="text-muted-foreground">{count}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Hover actions */}
      <div
        className={cn(
          "flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100",
          isOwn ? "flex-row-reverse" : "",
        )}
      >
        <button
          onClick={() => onReact?.(message)}
          className="rounded-lg p-1 text-muted-foreground hover:bg-bg-elevated hover:text-foreground"
          title="React"
        >
          <span className="text-sm">😊</span>
        </button>
        <button
          onClick={() => onReply?.(message)}
          className="rounded-lg p-1 text-muted-foreground hover:bg-bg-elevated hover:text-foreground"
          title="Reply"
        >
          <span className="text-xs">↩</span>
        </button>
      </div>
    </motion.div>
  )
}
