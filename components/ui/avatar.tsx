"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "radix-ui"
import { motion } from "framer-motion"

import { cn, getGradient, getInitials } from "@/lib/utils"

// ─── Size map ─────────────────────────────────────────────────────────────────

const SIZE_CLASSES = {
  xs: "size-5 text-[9px]",
  sm: "size-6 text-[10px]",
  md: "size-8 text-xs",
  lg: "size-10 text-sm",
  xl: "size-12 text-base",
} as const

export type AvatarSize = keyof typeof SIZE_CLASSES

// ─── Avatar ──────────────────────────────────────────────────────────────────

export interface AvatarProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root> {
  size?: AvatarSize
}

function Avatar({ className, size = "md", ...props }: AvatarProps) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        "group/avatar relative flex shrink-0 select-none",
        "rounded-full overflow-hidden",
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    />
  )
}

// ─── AvatarImage ─────────────────────────────────────────────────────────────

function AvatarImage({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full object-cover", className)}
      {...props}
    />
  )
}

// ─── AvatarFallback — gradient with initials ──────────────────────────────────

export interface AvatarFallbackProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback> {
  /** User ID — drives the deterministic gradient via getGradient() */
  userId?: string
  /** Display name — used to derive initials */
  name?: string
}

function AvatarFallback({
  className,
  userId = "default",
  name = "",
  children,
  ...props
}: AvatarFallbackProps) {
  const gradient = getGradient(userId)
  const initials = name ? getInitials(name) : null

  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full",
        "bg-gradient-to-br font-semibold text-white",
        gradient,
        className
      )}
      {...props}
    >
      {children ?? initials}
    </AvatarPrimitive.Fallback>
  )
}

// ─── AvatarBadge ──────────────────────────────────────────────────────────────

function AvatarBadge({ className, ...props }: React.ComponentPropsWithoutRef<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute right-0 bottom-0 z-10 inline-flex items-center justify-center",
        "rounded-full bg-primary text-primary-foreground",
        "ring-2 ring-[#0a0818]",
        // Size scales with parent avatar size
        "group-data-[size=xs]/avatar:size-1.5",
        "group-data-[size=sm]/avatar:size-2",
        "group-data-[size=md]/avatar:size-2.5",
        "group-data-[size=lg]/avatar:size-3",
        "group-data-[size=xl]/avatar:size-3.5",
        "group-data-[size=xs]/avatar:[&>svg]:hidden",
        "group-data-[size=sm]/avatar:[&>svg]:hidden",
        className
      )}
      {...props}
    />
  )
}

// ─── PresenceRing — animated online / away / offline indicator ────────────────

export type PresenceStatus = "online" | "away" | "offline" | "busy"

export interface PresenceRingProps {
  status?: PresenceStatus
  size?: AvatarSize
  className?: string
}

const PRESENCE_COLORS: Record<PresenceStatus, string> = {
  online: "bg-emerald-400",
  away:   "bg-amber-400",
  busy:   "bg-red-400",
  offline: "bg-white/30",
}

const PRESENCE_GLOW: Record<PresenceStatus, string> = {
  online:  "shadow-[0_0_6px_rgba(52,211,153,0.8)]",
  away:    "shadow-[0_0_6px_rgba(251,191,36,0.8)]",
  busy:    "shadow-[0_0_6px_rgba(248,113,113,0.8)]",
  offline: "",
}

const RING_SIZE: Record<AvatarSize, string> = {
  xs: "size-1.5 bottom-0 right-0",
  sm: "size-2 bottom-0 right-0",
  md: "size-2.5 bottom-0 right-0",
  lg: "size-3 bottom-0.5 right-0.5",
  xl: "size-3.5 bottom-0.5 right-0.5",
}

function PresenceRing({ status = "offline", size = "md", className }: PresenceRingProps) {
  const isAnimated = status === "online" || status === "away"

  return (
    <span
      data-slot="presence-ring"
      data-status={status}
      className={cn(
        "absolute z-10 rounded-full ring-2 ring-[#0a0818]",
        RING_SIZE[size],
        PRESENCE_COLORS[status],
        PRESENCE_GLOW[status],
        className
      )}
    >
      {/* Ripple pulse for online / away */}
      {isAnimated && (
        <motion.span
          className={cn(
            "absolute inset-0 rounded-full",
            PRESENCE_COLORS[status],
            "opacity-60"
          )}
          animate={{ scale: [1, 1.8, 1.8], opacity: [0.6, 0, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
            repeatDelay: 0.5,
          }}
        />
      )}
    </span>
  )
}

// ─── UserAvatar — convenience wrapper ────────────────────────────────────────
// Combines Avatar + AvatarImage + AvatarFallback + optional PresenceRing

export interface UserAvatarProps {
  src?: string | null
  name?: string
  userId?: string
  size?: AvatarSize
  status?: PresenceStatus
  showPresence?: boolean
  className?: string
}

function UserAvatar({
  src,
  name = "",
  userId = "default",
  size = "md",
  status = "offline",
  showPresence = false,
  className,
}: UserAvatarProps) {
  return (
    <div className={cn("relative inline-flex shrink-0", className)}>
      <Avatar size={size}>
        {src && <AvatarImage src={src} alt={name} />}
        <AvatarFallback userId={userId} name={name} />
      </Avatar>
      {showPresence && <PresenceRing status={status} size={size} />}
    </div>
  )
}

// ─── AvatarGroup ─────────────────────────────────────────────────────────────

function AvatarGroup({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-2",
        "*:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-[#0a0818]",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroupCount({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex size-8 shrink-0 items-center justify-center",
        "rounded-full bg-white/8 border border-white/12 text-xs text-white/70",
        "ring-2 ring-[#0a0818]",
        className
      )}
      {...props}
    />
  )
}

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarBadge,
  AvatarGroup,
  AvatarGroupCount,
  PresenceRing,
  UserAvatar,
}
