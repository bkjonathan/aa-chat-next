"use client"

import { Search, Pin, Users, MoreHorizontal, Hash } from "lucide-react"
import { useRoomStore } from "@/store/roomStore"
import { getGradient, getInitials } from "@/lib/utils"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import type { Room } from "@/types"

const IconButton = ({ icon: Icon, label, badge }: { icon: any, label: string, badge?: number }) => (
  <Tooltip>
    <TooltipTrigger asChild>
      <button className="relative w-[34px] h-[34px] rounded-lg flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors">
        <Icon className="w-4 h-4" />
        {badge && badge > 0 && (
          <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 ring-2 ring-[#0a0818]" />
        )}
      </button>
    </TooltipTrigger>
    <TooltipContent side="bottom" align="center" className="bg-[#1a172c] border-white/10 text-xs text-white font-medium py-1 px-2.5 rounded-md">
      {label}
    </TooltipContent>
  </Tooltip>
)

interface ChatHeaderProps {
  room: Room
}

export function ChatHeader({ room }: ChatHeaderProps) {
  const dmPartners = useRoomStore((state) => state.dmPartners)
  
  const renderInfo = () => {
    if (room.type === "channel") {
      return (
        <>
          <div className="h-8 w-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 backdrop-blur-md">
            <Hash className="w-4 h-4" />
          </div>
          <div className="font-semibold text-white/90 text-[15px]">{room.name}</div>
          <div className="px-2 py-0.5 rounded-full bg-white/10 text-xs text-white/60 font-medium">
            {room._count?.members || 0}
          </div>
        </>
      )
    }
    if (room.type === "direct") {
      const partner = dmPartners.get(room.id)
      const isOnline = partner?.isOnline ?? true
      
      return (
        <>
          <div className="relative">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-medium text-white ${getGradient(partner?.id || room.id)}`}>
              {getInitials(partner?.displayName || "User")}
            </div>
            {isOnline && (
               <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 bg-green-500 rounded-full border-[2px] border-[#0a0818]" />
            )}
          </div>
          <div className="flex flex-col justify-center translate-y-px">
            <div className="font-semibold text-white/90 text-[14px] leading-none">{partner?.displayName || room.name}</div>
            <div className="text-[11px] text-white/40 mt-1 leading-none">{isOnline ? "Active now" : "Offline"}</div>
          </div>
        </>
      )
    }
    
    // Group
    return (
      <>
        <div className={`h-8 w-8 rounded-lg flex items-center justify-center text-sm font-medium text-white ${getGradient(room.id)}`}>
          {room.name.charAt(0).toUpperCase()}
        </div>
        <div className="font-semibold text-white/90 text-sm">{room.name}</div>
        <div className="px-2 py-0.5 rounded-full bg-white/10 text-xs text-white/60 font-medium">
          {room._count?.members || 0}
        </div>
      </>
    )
  }



  return (
    <header className="h-14 flex items-center justify-between px-4 flex-shrink-0 bg-white/[0.03] backdrop-blur-[10px] border-b border-white/[0.07] z-10 w-full relative">
      <div className="flex items-center gap-3">
        {renderInfo()}
      </div>
      
      <div className="flex items-center gap-1">
        <TooltipProvider delayDuration={300}>
          <IconButton icon={Search} label="Search messages" />
          <IconButton icon={Pin} label="Pinned messages" badge={2} />
          <IconButton icon={Users} label="Members" />
          <IconButton icon={MoreHorizontal} label="More options" />
        </TooltipProvider>
      </div>
    </header>
  )
}
