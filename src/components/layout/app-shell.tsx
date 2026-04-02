"use client"

import { useUIStore } from "@/src/store/ui.store"
import { SocketProvider } from "@/src/providers/socket-provider"

interface AppShellProps {
  sidebar:  React.ReactNode
  children: React.ReactNode
}

export function AppShell({ sidebar, children }: AppShellProps) {
  const { sidebarOpen } = useUIStore()

  return (
    <SocketProvider>
      <div
        className="flex h-screen overflow-hidden"
        style={{ background: "var(--bg-base)" }}
      >
        {/* Sidebar */}
        <aside
          className="relative flex-shrink-0 border-r border-glass-border transition-all duration-200"
          style={{ width: sidebarOpen ? "280px" : "0px", overflow: "hidden" }}
        >
          <div className="flex h-full w-[280px] flex-col">{sidebar}</div>
        </aside>

        {/* Main content */}
        <main className="relative flex flex-1 flex-col overflow-hidden">
          {children}
        </main>
      </div>
    </SocketProvider>
  )
}
