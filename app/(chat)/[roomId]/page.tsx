"use client"

import { useEffect, use } from "react"
import { useRouter } from "next/navigation"
import { useGetRoom } from "@/hooks/useRooms"
import { useRoomStore } from "@/store/roomStore"
import { ChatArea } from "@/components/layout/ChatArea"

export default function RoomPage({ params }: { params: Promise<{ roomId: string }> }) {
  const resolvedParams = use(params)
  const roomId = resolvedParams.roomId
  const router = useRouter()
  
  const { data: room, isLoading, isError } = useGetRoom(roomId)
  const setActiveRoom = useRoomStore((state) => state.setActiveRoom)

  useEffect(() => {
    setActiveRoom(roomId)
  }, [roomId, setActiveRoom])

  if (isError) {
    router.push("/chat")
    return null
  }

  if (isLoading && !room) {
    return (
      <div className="flex-1 h-full w-full bg-white/[0.01] flex items-center justify-center border-l w-[1px] border-white/5">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  // Mocking the room if none returned by dummy hook
  const displayRoom = room || {
    id: roomId,
    name: `Room ${roomId.slice(0, 4)}...`,
    slug: roomId,
    type: "channel",
    _count: { members: 12, messages: 100 }
  } as any

  return <ChatArea room={displayRoom} />
}
