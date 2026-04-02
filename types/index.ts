// ─── Primitives ───────────────────────────────────────────────────────────────

export type ID = string

export type MessageType =
  | "text"
  | "image"
  | "video"
  | "audio"
  | "file"
  | "system"

export type RoomType = "direct" | "group" | "channel"

export type MemberRole = "owner" | "admin" | "member" | "guest"

export type NotificationType =
  | "mention"
  | "message"
  | "reaction"
  | "room_invite"
  | "room_join"
  | "system"

// ─── User ─────────────────────────────────────────────────────────────────────

export interface User {
  id: ID
  email: string
  username: string
  displayName: string
  avatarUrl: string | null
  bio: string | null
  isOnline: boolean
  lastSeenAt: string | null
  createdAt: string
  updatedAt: string
}

export interface UserProfile extends User {
  rooms: Room[]
  _count: {
    rooms: number
    messages: number
  }
}

// ─── Room ─────────────────────────────────────────────────────────────────────

export interface Room {
  id: ID
  name: string
  slug: string
  description: string | null
  avatarUrl: string | null
  type: RoomType
  isPrivate: boolean
  isArchived: boolean
  createdAt: string
  updatedAt: string
  createdById: ID
  lastMessage: Message | null
  _count: {
    members: number
    messages: number
  }
}

export interface RoomWithMembers extends Room {
  members: RoomMember[]
}

// ─── RoomMember ───────────────────────────────────────────────────────────────

export interface RoomMember {
  id: ID
  roomId: ID
  userId: ID
  role: MemberRole
  joinedAt: string
  lastReadAt: string | null
  isMuted: boolean
  user: User
}

// ─── Message ──────────────────────────────────────────────────────────────────

export interface Message {
  id: ID
  roomId: ID
  senderId: ID
  parentId: ID | null
  type: MessageType
  content: string
  metadata: MessageMetadata | null
  isEdited: boolean
  isDeleted: boolean
  isPinned: boolean
  createdAt: string
  updatedAt: string
  sender: User
  parent: Message | null
  reactions: MessageReaction[]
  readBy: MessageRead[]
  _count: {
    replies: number
    reactions: number
  }
}

export interface MessageMetadata {
  fileName?: string
  fileSize?: number
  mimeType?: string
  width?: number
  height?: number
  duration?: number
  thumbnailUrl?: string
  url?: string
}

// ─── MessageReaction ──────────────────────────────────────────────────────────

export interface MessageReaction {
  id: ID
  messageId: ID
  userId: ID
  emoji: string
  createdAt: string
  user: User
}

export interface ReactionSummary {
  emoji: string
  count: number
  users: User[]
  hasReacted: boolean
}

// ─── MessageRead ──────────────────────────────────────────────────────────────

export interface MessageRead {
  id: ID
  messageId: ID
  userId: ID
  readAt: string
  user: User
}

// ─── Notification ─────────────────────────────────────────────────────────────

export interface Notification {
  id: ID
  userId: ID
  type: NotificationType
  title: string
  body: string
  imageUrl: string | null
  isRead: boolean
  actionUrl: string | null
  metadata: Record<string, unknown> | null
  createdAt: string
  readAt: string | null
}

// ─── PushSubscription ─────────────────────────────────────────────────────────

export interface PushSubscription {
  id: ID
  userId: ID
  endpoint: string
  p256dh: string
  auth: string
  createdAt: string
}

// ─── API Shapes ───────────────────────────────────────────────────────────────

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

export interface AuthResponse {
  user: User
  tokens: AuthTokens
}

export interface ApiError {
  statusCode: number
  message: string
  error: string
  details?: Record<string, string[]>
}

// ─── Socket Events ────────────────────────────────────────────────────────────

export interface SocketEvents {
  // Emitted by client
  "room:join":         { roomId: ID }
  "room:leave":        { roomId: ID }
  "message:send":      { roomId: ID; content: string; type?: MessageType; parentId?: ID }
  "message:read":      { messageId: ID; roomId: ID }
  "typing:start":      { roomId: ID }
  "typing:stop":       { roomId: ID }
  "reaction:add":      { messageId: ID; emoji: string }
  "reaction:remove":   { messageId: ID; emoji: string }

  // Emitted by server
  "message:new":       Message
  "message:updated":   Message
  "message:deleted":   { messageId: ID; roomId: ID }
  "typing:users":      { roomId: ID; users: Pick<User, "id" | "username" | "displayName">[] }
  "user:online":       { userId: ID }
  "user:offline":      { userId: ID; lastSeenAt: string }
  "room:updated":      Room
  "notification:new":  Notification
}

// ─── UI State ─────────────────────────────────────────────────────────────────

export interface TypingUser {
  id: ID
  username: string
  displayName: string
}

export interface UploadProgress {
  fileId: string
  fileName: string
  progress: number
  status: "pending" | "uploading" | "done" | "error"
  url?: string
}
