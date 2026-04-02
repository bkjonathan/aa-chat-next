import { create } from "zustand"

import type { ID, Message, TypingUser, UploadProgress } from "@/types"

interface ChatState {
  activeRoomId:  ID | null
  messages:      Record<ID, Message[]>
  typingUsers:   Record<ID, TypingUser[]>
  uploads:       UploadProgress[]
  replyTo:       Message | null

  setActiveRoom:    (roomId: ID | null) => void
  setMessages:      (roomId: ID, messages: Message[]) => void
  prependMessages:  (roomId: ID, messages: Message[]) => void
  addMessage:       (roomId: ID, message: Message) => void
  updateMessage:    (roomId: ID, message: Message) => void
  deleteMessage:    (roomId: ID, messageId: ID) => void
  setTypingUsers:   (roomId: ID, users: TypingUser[]) => void
  addUpload:        (upload: UploadProgress) => void
  updateUpload:     (fileId: string, patch: Partial<UploadProgress>) => void
  removeUpload:     (fileId: string) => void
  setReplyTo:       (message: Message | null) => void
}

export const useChatStore = create<ChatState>()((set) => ({
  activeRoomId: null,
  messages:     {},
  typingUsers:  {},
  uploads:      [],
  replyTo:      null,

  setActiveRoom: (roomId) => set({ activeRoomId: roomId }),

  setMessages: (roomId, messages) =>
    set((s) => ({ messages: { ...s.messages, [roomId]: messages } })),

  prependMessages: (roomId, messages) =>
    set((s) => ({
      messages: {
        ...s.messages,
        [roomId]: [...messages, ...(s.messages[roomId] ?? [])],
      },
    })),

  addMessage: (roomId, message) =>
    set((s) => ({
      messages: {
        ...s.messages,
        [roomId]: [...(s.messages[roomId] ?? []), message],
      },
    })),

  updateMessage: (roomId, updated) =>
    set((s) => ({
      messages: {
        ...s.messages,
        [roomId]: (s.messages[roomId] ?? []).map((m) =>
          m.id === updated.id ? updated : m,
        ),
      },
    })),

  deleteMessage: (roomId, messageId) =>
    set((s) => ({
      messages: {
        ...s.messages,
        [roomId]: (s.messages[roomId] ?? []).map((m) =>
          m.id === messageId ? { ...m, isDeleted: true, content: "" } : m,
        ),
      },
    })),

  setTypingUsers: (roomId, users) =>
    set((s) => ({ typingUsers: { ...s.typingUsers, [roomId]: users } })),

  addUpload: (upload) =>
    set((s) => ({ uploads: [...s.uploads, upload] })),

  updateUpload: (fileId, patch) =>
    set((s) => ({
      uploads: s.uploads.map((u) => (u.fileId === fileId ? { ...u, ...patch } : u)),
    })),

  removeUpload: (fileId) =>
    set((s) => ({ uploads: s.uploads.filter((u) => u.fileId !== fileId) })),

  setReplyTo: (message) => set({ replyTo: message }),
}))
