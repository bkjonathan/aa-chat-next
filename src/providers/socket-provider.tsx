"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react"
import type { Socket } from "socket.io-client"

import { disconnectSocket, getSocket } from "@/lib/socket"

interface SocketContextValue {
  socket: Socket | null
  isConnected: boolean
}

const SocketContext = createContext<SocketContextValue>({
  socket:      null,
  isConnected: false,
})

export function SocketProvider({ children }: { children: React.ReactNode }) {
  const [isConnected, setIsConnected] = useState(false)
  const socketRef = useRef<Socket | null>(null)

  const init = useCallback(() => {
    const sock = getSocket()
    socketRef.current = sock

    sock.on("connect",    () => setIsConnected(true))
    sock.on("disconnect", () => setIsConnected(false))
    setIsConnected(sock.connected)
  }, [])

  useEffect(() => {
    init()
    return () => {
      disconnectSocket()
    }
  }, [init])

  return (
    <SocketContext.Provider value={{ socket: socketRef.current, isConnected }}>
      {children}
    </SocketContext.Provider>
  )
}

export function useSocketContext() {
  return useContext(SocketContext)
}
