import { io, type Socket } from "socket.io-client"

import type { SocketEvents } from "@/types"

// ─── Typed event emitter wrapper ──────────────────────────────────────────────

type EventKey = keyof SocketEvents

type Listener<K extends EventKey> = (payload: SocketEvents[K]) => void

// ─── Singleton socket instance ────────────────────────────────────────────────

let socket: Socket | null = null

function getAccessToken(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem("access_token")
}

export function getSocket(): Socket {
  if (socket?.connected) return socket

  socket = io(process.env.NEXT_PUBLIC_WS_URL ?? "http://localhost:3001", {
    auth: { token: getAccessToken() },
    autoConnect:       true,
    reconnection:      true,
    reconnectionDelay: 1_000,
    reconnectionDelayMax: 5_000,
    reconnectionAttempts: Infinity,
    transports:        ["websocket", "polling"],
    withCredentials:   true,
  })

  socket.on("connect", () => {
    console.debug("[socket] connected:", socket?.id)
  })

  socket.on("disconnect", (reason) => {
    console.debug("[socket] disconnected:", reason)
  })

  socket.on("connect_error", (err) => {
    console.error("[socket] connection error:", err.message)
    // Refresh auth token on next attempt
    if (socket) {
      socket.auth = { token: getAccessToken() }
    }
  })

  return socket
}

export function disconnectSocket(): void {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

// ─── Typed emitter ────────────────────────────────────────────────────────────

export const socketEmit = <K extends EventKey>(
  event: K,
  payload: SocketEvents[K],
): void => {
  getSocket().emit(event as string, payload)
}

export const socketOn = <K extends EventKey>(
  event: K,
  listener: Listener<K>,
): (() => void) => {
  const sock = getSocket()
  sock.on(event as string, listener as (...args: unknown[]) => void)
  return () => {
    sock.off(event as string, listener as (...args: unknown[]) => void)
  }
}

export const socketOff = <K extends EventKey>(
  event: K,
  listener: Listener<K>,
): void => {
  socket?.off(event as string, listener as (...args: unknown[]) => void)
}
