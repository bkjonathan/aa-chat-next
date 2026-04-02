"use client"

import { useRoomStore } from "@/store/roomStore"
import { ChatHeader } from "./ChatHeader"
import { motion } from "framer-motion"
import { MessageSquareDashed } from "lucide-react"
import type { Room } from "@/types"

interface ChatAreaProps {
  room?: Room
}

export function ChatArea({ room }: ChatAreaProps) {
  
  if (!room) {
    return (
      <div className="flex-1 flex items-center justify-center h-full w-full relative overflow-hidden bg-white/[0.01]">
        {/* Decorative blurred shapes behind the empty state */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="relative z-10 flex flex-col items-center text-center p-8 max-w-sm w-full mx-4 rounded-3xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-3xl shadow-2xl"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-white/10 flex items-center justify-center mb-5">
            <MessageSquareDashed className="w-8 h-8 text-indigo-400" />
          </div>
          <h2 className="text-[17px] font-semibold text-white mb-2">Select a conversation</h2>
          <p className="text-sm text-white/50 leading-relaxed">
            Choose a room from the left to start chatting, or create a new one to connect with your team.
          </p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full w-full bg-white/[0.02]">
      <ChatHeader room={room} />
      
      {/* Message List Stub */}
      <div className="flex-1 overflow-hidden relative flex flex-col">
        <div className="flex-1 flex items-center justify-center opacity-30 pointer-events-none">
          <div className="text-center">
            <MessageSquareDashed className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <p className="text-sm text-white/40 font-medium">Message List coming soon</p>
          </div>
        </div>
      </div>

      {/* Message Composer Stub */}
      <div className="p-4 flex-shrink-0">
        <div className="min-h-[48px] rounded-[14px] bg-white/[0.05] border border-white/[0.08] flex items-center px-4 text-white/30 text-[15px] hover:border-white/10 transition-colors cursor-text">
          Type a message...
        </div>
      </div>
    </div>
  )
}
