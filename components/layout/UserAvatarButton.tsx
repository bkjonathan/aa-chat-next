"use client"

import { motion } from "framer-motion"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { getGradient, getInitials } from "@/lib/utils"

export function UserAvatarButton() {
  // Mock user for now since auth store isn't fully defined yet
  const user = { id: "1", displayName: "Test User", isOnline: true }
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="relative outline-none">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`h-11 w-11 rounded-full flex items-center justify-center text-white font-medium ${getGradient(user.id)}`}
        >
          {getInitials(user.displayName)}
        </motion.div>
        {/* Presence Ring */}
        {user.isOnline && (
          <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 bg-green-500 rounded-full border-2 border-[#0a0818] animate-pulse" />
        )}
      </DropdownMenuTrigger>
      
      <DropdownMenuContent align="end" side="right" sideOffset={12} className="w-56 glass-panel border border-white/10 bg-white/5 backdrop-blur-2xl text-white rounded-xl shadow-2xl">
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-sm font-medium text-white/80">Status</span>
        </div>
        <div className="flex items-center gap-3 px-3 py-2 pb-3">
          <button className="h-3.5 w-3.5 rounded-full bg-green-500 hover:scale-110 hover:ring-2 hover:ring-green-500/40 hover:ring-offset-1 hover:ring-offset-[#1a172c] transition-all" aria-label="Online" />
          <button className="h-3.5 w-3.5 rounded-full bg-yellow-400 hover:scale-110 hover:ring-2 hover:ring-yellow-400/40 hover:ring-offset-1 hover:ring-offset-[#1a172c] transition-all" aria-label="Away" />
          <button className="h-3.5 w-3.5 rounded-full bg-red-500 hover:scale-110 hover:ring-2 hover:ring-red-500/40 hover:ring-offset-1 hover:ring-offset-[#1a172c] transition-all" aria-label="Do Not Disturb" />
          <button className="h-3.5 w-3.5 rounded-full bg-gray-500 hover:scale-110 hover:ring-2 hover:ring-gray-500/40 hover:ring-offset-1 hover:ring-offset-[#1a172c] transition-all" aria-label="Offline" />
        </div>
        <DropdownMenuSeparator className="bg-white/5 h-px" />
        <DropdownMenuItem className="hover:bg-white/10 cursor-pointer rounded-md mx-1 my-1 px-3 py-2 text-sm text-white/90">Profile</DropdownMenuItem>
        <DropdownMenuItem className="hover:bg-white/10 cursor-pointer rounded-md mx-1 my-1 px-3 py-2 text-sm text-white/90">Settings</DropdownMenuItem>
        <DropdownMenuSeparator className="bg-white/5 h-px" />
        <DropdownMenuItem className="hover:bg-red-500/20 cursor-pointer rounded-md mx-1 my-1 px-3 py-2 text-sm text-red-400 focus:text-red-400 focus:bg-red-500/10 transition-colors">Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
