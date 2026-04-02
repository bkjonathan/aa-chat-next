import { clsx, type ClassValue } from "clsx"
import { format, formatDistanceToNow, isToday, isYesterday } from "date-fns"
import { twMerge } from "tailwind-merge"

// ─── Tailwind class merger ────────────────────────────────────────────────────

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

// ─── Time formatting ──────────────────────────────────────────────────────────

/**
 * Formats a date/timestamp as a short time string (e.g. "3:42 PM").
 */
export function formatTime(date: Date | string | number): string {
  return format(new Date(date), "h:mm a")
}

/**
 * Formats a date for message group headers:
 * - Today     → "Today"
 * - Yesterday → "Yesterday"
 * - < 7 days  → relative (e.g. "3 days ago")
 * - Older     → "Apr 2, 2026"
 */
export function formatDate(date: Date | string | number): string {
  const d = new Date(date)
  if (isToday(d))     return "Today"
  if (isYesterday(d)) return "Yesterday"

  const diff = Date.now() - d.getTime()
  if (diff < 7 * 24 * 60 * 60 * 1000) {
    return formatDistanceToNow(d, { addSuffix: true })
  }
  return format(d, "MMM d, yyyy")
}

/**
 * Formats an ISO timestamp as a full datetime string (e.g. "Apr 2, 2026 3:42 PM").
 */
export function formatDateTime(date: Date | string | number): string {
  return format(new Date(date), "MMM d, yyyy h:mm a")
}

// ─── File size formatting ─────────────────────────────────────────────────────

/**
 * Formats a byte count into a human-readable file size string.
 * e.g. 1_048_576 → "1.0 MB"
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B"
  const units = ["B", "KB", "MB", "GB", "TB"]
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  const value = bytes / Math.pow(1024, i)
  return `${value.toFixed(i === 0 ? 0 : 1)} ${units[i]}`
}

// ─── User helpers ─────────────────────────────────────────────────────────────

/**
 * Returns initials from a display name (up to 2 chars).
 * e.g. "John Doe" → "JD", "Alice" → "AL"
 */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  }
  return name.slice(0, 2).toUpperCase()
}

/**
 * Returns a deterministic indigo/violet gradient class for a given user ID.
 * Useful for avatar placeholders.
 */
const GRADIENTS = [
  "from-indigo-500 to-violet-600",
  "from-violet-500 to-purple-600",
  "from-blue-500 to-indigo-600",
  "from-purple-500 to-pink-600",
  "from-indigo-400 to-cyan-500",
  "from-violet-400 to-indigo-600",
  "from-fuchsia-500 to-violet-600",
  "from-cyan-500 to-blue-600",
] as const

export function getGradient(userId: string): string {
  let hash = 0
  for (let i = 0; i < userId.length; i++) {
    hash = userId.charCodeAt(i) + ((hash << 5) - hash)
  }
  const index = Math.abs(hash) % GRADIENTS.length
  return `bg-gradient-to-br ${GRADIENTS[index]}`
}

// ─── String helpers ───────────────────────────────────────────────────────────

/**
 * Truncates a string to maxLength, appending an ellipsis if trimmed.
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength - 1).trimEnd() + "…"
}
