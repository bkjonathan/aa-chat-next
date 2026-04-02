"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { motion } from "framer-motion"
import { Toaster } from "@/components/ui/sonner"
import { WorkspaceSidebar } from "@/components/layout/WorkspaceSidebar"
import { RoomList } from "@/components/layout/RoomList"
import { useUiStore } from "@/store/uiStore"
import { useRoomStore } from "@/store/roomStore"

// Setup query client
const queryClient = new QueryClient()

export default function ChatLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { openCommandPalette } = useUiStore()
  const [mounted, setMounted] = useState(false)
  
  // Dummy auth check
  const isAuthenticated = true // Replace with useAuthStore().isAuthenticated

  useEffect(() => {
    setMounted(true)
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        openCommandPalette()
      }
      // Escape
      if (e.key === "Escape") {
        // Handle escapes (close panels) - uiStore implementation needed
      }
      
      // Cmd 1-9
      if ((e.metaKey || e.ctrlKey) && parseInt(e.key) >= 1 && parseInt(e.key) <= 9) {
        e.preventDefault()
        const index = parseInt(e.key) - 1
        const rooms = useRoomStore.getState().rooms
        if (rooms[index]) {
          router.push(`/chat/${rooms[index].id}`)
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [openCommandPalette, router])

  if (!mounted || !isAuthenticated) return null

  return (
    <QueryClientProvider client={queryClient}>
      <div className="h-[100dvh] w-screen overflow-hidden bg-[#0a0818] relative text-white selection:bg-indigo-500/30">
        {/* Animated Orbs Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-25">
          <motion.div
            animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[20%] -left-[10%] w-[50%] h-[70%] bg-indigo-600/30 rounded-full blur-[120px]"
          />
          <motion.div
            animate={{ x: [0, -100, 0], y: [0, 50, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] bg-violet-600/30 rounded-full blur-[100px]"
          />
          <motion.div
            animate={{ x: [0, 50, 0], y: [0, 100, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-[20%] left-[20%] w-[60%] h-[50%] bg-blue-600/20 rounded-full blur-[120px]"
          />
        </div>

        <div className="flex h-full w-full relative z-10">
          <WorkspaceSidebar />
          
          <div className="flex-1 overflow-hidden h-full flex">
            {/* Desktop Panel Layout */}
            <div className="hidden md:block w-full h-full">
              <ResizablePanelGroup orientation="horizontal">
                <ResizablePanel defaultSize={22} minSize={16} maxSize={28} className="h-full">
                  <RoomList />
                </ResizablePanel>
                
                <ResizableHandle className="w-px bg-white/4 hover:w-1 hover:bg-white/10 active:w-1 active:bg-indigo-500/50 transition-all flex flex-col justify-center items-center group cursor-col-resize z-20 relative">
                  <div className="h-10 w-1 flex flex-col gap-[2px] items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity absolute">
                    <div className="w-1 h-1 rounded-full bg-white/70" />
                    <div className="w-1 h-1 rounded-full bg-white/70" />
                    <div className="w-1 h-1 rounded-full bg-white/70" />
                  </div>
                </ResizableHandle>
                
                <ResizablePanel className="h-full">
                  {children}
                </ResizablePanel>
              </ResizablePanelGroup>
            </div>
            
            {/* Mobile Layout Placeholder */}
            <div className="md:hidden w-full h-full flex">
              {children}
            </div>
          </div>
        </div>
      </div>
      <Toaster theme="dark" richColors position="bottom-right" />
    </QueryClientProvider>
  )
}
