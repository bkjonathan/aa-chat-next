"use client"

import { motion } from "framer-motion"
import { useRoomStore } from "@/store/roomStore"
import { useRouter } from "next/navigation"
import { getGradient, getInitials, formatTime } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Hash } from "lucide-react"
import type { Room } from "@/types"

interface RoomItemProps {
  room: Room
  isActive: boolean
}

export function RoomItem({ room, isActive }: RoomItemProps) {
  const setActiveRoom = useRoomStore((state) => state.setActiveRoom)
  const dmPartners = useRoomStore((state) => state.dmPartners)
  const router = useRouter()

  const handleClick = () => {
    setActiveRoom(room.id)
    router.push(`/chat/${room.id}`)
  }

  // Mock unread count based on id for demo, normally from room._count or another field
  const unreadCount = room.id === "2" ? 3 : 0

  // Render left avatar depending on room type
  const renderAvatar = () => {
    if (room.type === "direct") {
      const partner = dmPartners.get(room.id)
      const isOnline = partner?.isOnline ?? true // Default to true for demo
      const displayName = partner?.displayName || "User"
      
      return (
        <div className="relative">
          <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-medium text-white ${getGradient(partner?.id || room.id)}`}>
            {getInitials(displayName)}
          </div>
          {isOnline && (
            <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 bg-green-500 rounded-full border border-[rgba(30,28,45,1)]" />
          )}
        </div>
      )
    }
    if (room.type === "channel") {
      return (
        <div className="h-8 w-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 backdrop-blur-md">
          <Hash className="w-4 h-4" />
        </div>
      )
    }
    // Group type
    return (
      <div className={`h-8 w-8 rounded-lg flex items-center justify-center text-xs font-medium text-white ${getGradient(room.id)}`}>
        {room.name.charAt(0).toUpperCase()}
      </div>
    )
  }

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ backgroundColor: "rgba(255,255,255,0.06)" }}
      whileTap={{ scale: 0.98 }}
      className={`relative w-full flex items-center gap-3 h-[52px] px-2.5 py-2 mx-1.5 mb-1 rounded-[10px] text-left transition-colors ${
        isActive 
          ? "bg-indigo-500/20 border border-indigo-500/25" 
          : "bg-transparent border border-transparent hover:border-white/5"
      }`}
    >
      {isActive && (
        <motion.div 
          layoutId="room-active-indicator"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-indigo-500 rounded-r-full"
        />
      )}

      <div className="flex-shrink-0">
        {renderAvatar()}
      </div>

      <div className="flex flex-col flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-white/85 truncate">
            {room.type === "direct" ? dmPartners.get(room.id)?.displayName || room.name : room.name}
          </span>
          {room.lastMessage && (
            <span className="text-[10px] text-white/30 font-mono whitespace-nowrap">
              {formatTime(room.lastMessage.createdAt)}
            </span>
          )}
        </div>
        <div className="text-xs text-white/40 truncate">
          {room.lastMessage?.content || <span className="italic text-white/20">No messages yet</span>}
        </div>
      </div>

      {unreadCount > 0 && (
        <Badge variant="default" className="bg-indigo-500 hover:bg-indigo-600 text-white border-none h-5 px-1.5 min-w-[20px] flex items-center justify-center rounded-full text-[10px]">
          {unreadCount}
        </Badge>
      )}
    </motion.button>
  )
}
