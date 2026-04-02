"use client"

import { MessageSquare, Users, Bell, Settings } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { UserAvatarButton } from "./UserAvatarButton"
import { cn } from "@/lib/utils"

interface NavItem {
  icon: React.ElementType
  href: string
  label: string
  badge?: number
}

const navItems: NavItem[] = [
  { icon: MessageSquare, href: "/chat", label: "Chat" },
  { icon: Users, href: "/people", label: "People" },
  { icon: Bell, href: "/notifications", label: "Notifications", badge: 3 },
  { icon: Settings, href: "/settings", label: "Settings" },
]

export function WorkspaceSidebar() {
  const pathname = usePathname()

  return (
    <div className="w-[72px] flex-shrink-0 flex flex-col items-center py-5 bg-white/[0.03] border-r border-white/5 hidden md:flex h-full z-10">
      {/* Top Logo */}
      <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold text-xl shadow-[0_0_20px_rgba(99,102,241,0.4)] mb-8 shrink-0">
        C
      </div>
      
      {/* Nav Section */}
      <div className="flex-1 flex flex-col gap-4 w-full px-3">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href)
          
          return (
            <Link href={item.href} key={item.label} className="relative w-full">
              <motion.div
                whileTap={{ scale: 0.94 }}
                className={cn(
                  "relative flex items-center justify-center h-12 w-full rounded-[14px] transition-colors",
                  isActive 
                    ? "bg-indigo-500/20 border border-indigo-500/30 text-indigo-400" 
                    : "text-white/50 hover:bg-white/5 hover:text-white"
                )}
              >
                {isActive && (
                  <motion.div 
                    layoutId="sidebar-active-indicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-indigo-500 rounded-r-full"
                  />
                )}
                
                <item.icon className="w-[22px] h-[22px]" />
                
                {/* Notification Badge */}
                {item.badge && item.badge > 0 && (
                  <div className="absolute top-2.5 right-2 sm:right-2.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-[#0a0818]" />
                )}
              </motion.div>
            </Link>
          )
        })}
      </div>
      
      {/* Bottom Section */}
      <div className="mt-auto pt-4 mb-2 shrink-0">
        <UserAvatarButton />
      </div>
    </div>
  )
}
