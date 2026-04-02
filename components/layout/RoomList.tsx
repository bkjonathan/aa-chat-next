"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, ChevronDown, Plus, ChevronRight } from "lucide-react"
import { useGetRooms } from "@/hooks/useRooms"
import { useUiStore } from "@/store/uiStore"
import { useRoomStore } from "@/store/roomStore"
import { ScrollArea } from "@/components/ui/scroll-area"
import { SkeletonRoomItem } from "./SkeletonRoomItem"
import { RoomItem } from "./RoomItem"
import type { Room } from "@/types"

export function RoomList() {
  const { data: rooms = [], isLoading } = useGetRooms()
  const activeRoomId = useRoomStore((state) => state.activeRoomId)
  const { openCommandPalette, setCreateRoomModal } = useUiStore()

  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    direct: true,
    channel: true,
    group: true
  })

  const toggleSection = (section: string) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section] }))
  }

  // Group rooms
  // For dev demo without a real backend, we mock 1 of each type if empty, 
  // but let's strictly use the fetched data:
  const dms = rooms.filter(r => r.type === "direct")
  const channels = rooms.filter(r => r.type === "channel")
  const groups = rooms.filter(r => r.type === "group")

  const renderSection = (title: string, type: string, items: Room[], createType: "dm" | "channel" | "group") => {
    const isExpanded = expanded[type]
    
    return (
      <div className="mb-4">
        <div 
          className="flex items-center justify-between px-4 py-1.5 cursor-pointer group"
          onClick={() => toggleSection(type)}
        >
          <div className="flex items-center gap-1.5 text-xs font-semibold text-white/40 group-hover:text-white/60 transition-colors uppercase tracking-wider">
            <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? "rotate-90" : ""}`} />
            {title}
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation()
              setCreateRoomModal(createType)
            }}
            className="w-5 h-5 rounded flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 opacity-0 group-hover:opacity-100 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="pt-1">
                {isLoading ? (
                  Array(3).fill(0).map((_, i) => <SkeletonRoomItem key={i} />)
                ) : items.length > 0 ? (
                  items.map(room => (
                    <RoomItem key={room.id} room={room} isActive={room.id === activeRoomId} />
                  ))
                ) : (
                  <div className="px-5 py-2 text-xs text-white/30 italic flex items-center gap-1">
                    No {title.toLowerCase()} yet. 
                    <button 
                      onClick={() => setCreateRoomModal(createType)}
                      className="text-indigo-400 hover:text-indigo-300 not-italic ml-1"
                    >
                      Create one
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col bg-white/[0.015] backdrop-blur-3xl overflow-hidden rounded-tl-2xl border-l border-t border-white/10 md:border-none md:rounded-none md:bg-transparent">
      {/* Header */}
      <div className="h-14 flex items-center justify-between px-4 flex-shrink-0 border-b border-white/5">
        <h1 className="font-semibold text-white/90 text-[15px]">Antigravity Workspace</h1>
        <button className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-white/10 text-white/50 transition-colors">
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Search Input */}
      <div className="px-4 py-3 flex-shrink-0">
        <button 
          onClick={openCommandPalette}
          className="w-full h-9 bg-white/[0.06] hover:bg-white/[0.08] border border-white/[0.04] rounded-lg flex items-center px-2.5 gap-2 transition-colors group"
        >
          <Search className="w-4 h-4 text-white/40 group-hover:text-white/60" />
          <span className="text-sm text-white/40 group-hover:text-white/60 flex-1 text-left">Search...</span>
          <div className="flex items-center gap-1 border border-white/10 rounded px-1.5 py-0.5 bg-black/20">
            <span className="text-[10px] text-white/50 font-mono">⌘K</span>
          </div>
        </button>
      </div>

      {/* Scrollable Room List */}
      <ScrollArea className="flex-1 px-1.5 pb-4">
        {renderSection("Direct Messages", "direct", dms, "dm")}
        {renderSection("Channels", "channel", channels, "channel")}
        {renderSection("Groups", "group", groups, "group")}
      </ScrollArea>
    </div>
  )
}
