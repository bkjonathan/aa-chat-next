"use client"

import * as React from "react"
import { motion, type HTMLMotionProps } from "framer-motion"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

// ─── Variants ────────────────────────────────────────────────────────────────

const badgeVariants = cva(
  [
    // Base glass pill
    "inline-flex h-fit w-fit shrink-0 items-center justify-center gap-1",
    "rounded-full px-2.5 py-0.5",
    "text-xs font-medium whitespace-nowrap",
    "border backdrop-blur-sm",
    "transition-all duration-200",
    "[&>svg]:pointer-events-none [&>svg]:size-3",
  ],
  {
    variants: {
      variant: {
        // ── Count / notification ───────────────────────────────────────────
        /** Unread message count — indigo pill */
        unread: [
          "bg-indigo-500/25 border-indigo-500/40 text-indigo-200",
          "shadow-[0_0_8px_rgba(99,102,241,0.3)]",
        ],
        // ── Presence ──────────────────────────────────────────────────────
        /** Online — green pulse */
        online: [
          "bg-emerald-500/20 border-emerald-500/35 text-emerald-300",
          "shadow-[0_0_8px_rgba(52,211,153,0.25)]",
        ],
        /** Away — yellow */
        away: [
          "bg-amber-500/20 border-amber-500/35 text-amber-300",
          "shadow-[0_0_8px_rgba(251,191,36,0.2)]",
        ],
        /** Offline — muted gray */
        offline: [
          "bg-white/6 border-white/10 text-white/40",
        ],
        /** Busy — red */
        busy: [
          "bg-red-500/20 border-red-500/35 text-red-300",
          "shadow-[0_0_8px_rgba(248,113,113,0.25)]",
        ],
        // ── Role badges ───────────────────────────────────────────────────
        /** Owner — gold */
        owner: [
          "bg-amber-400/20 border-amber-400/40 text-amber-300",
          "shadow-[0_0_8px_rgba(251,191,36,0.25)]",
        ],
        /** Admin — violet */
        admin: [
          "bg-violet-500/20 border-violet-500/40 text-violet-300",
          "shadow-[0_0_8px_rgba(139,92,246,0.25)]",
        ],
        /** Member — slate */
        member: [
          "bg-white/6 border-white/10 text-white/55",
        ],
        // ── Status / generic ──────────────────────────────────────────────
        /** Default indigo glass */
        default: [
          "bg-indigo-500/15 border-indigo-500/25 text-indigo-300",
        ],
        /** Success green */
        success: [
          "bg-emerald-500/20 border-emerald-500/35 text-emerald-300",
        ],
        /** Error red */
        destructive: [
          "bg-red-500/15 border-red-500/25 text-red-400",
        ],
        /** Muted outline */
        outline: [
          "bg-transparent border-white/15 text-white/60",
        ],
        /** Secondary muted */
        secondary: [
          "bg-white/8 border-white/12 text-white/70",
        ],
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

// ─── Types ────────────────────────────────────────────────────────────────────

export interface BadgeProps
  extends Omit<HTMLMotionProps<"span">, "children">,
    VariantProps<typeof badgeVariants> {
  asChild?: boolean
  /** Render a pulsing dot indicator alongside the text */
  pulse?: boolean
  children?: React.ReactNode
}

// ─── Pulse dot ────────────────────────────────────────────────────────────────

const PULSE_COLORS: Record<string, string> = {
  online:   "bg-emerald-400",
  away:     "bg-amber-400",
  busy:     "bg-red-400",
  unread:   "bg-indigo-400",
  default:  "bg-indigo-400",
  success:  "bg-emerald-400",
}

function PulseDot({ variant }: { variant?: string | null }) {
  const color = PULSE_COLORS[variant ?? "default"] ?? "bg-white/50"
  return (
    <span className="relative flex size-1.5 shrink-0">
      <motion.span
        className={cn("absolute inset-0 rounded-full opacity-70", color)}
        animate={{ scale: [1, 2, 1], opacity: [0.7, 0, 0.7] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
      />
      <span className={cn("relative inline-flex size-1.5 rounded-full", color)} />
    </span>
  )
}

// ─── Component ───────────────────────────────────────────────────────────────

function Badge({
  className,
  variant = "default",
  asChild = false,
  pulse = false,
  children,
  ...props
}: BadgeProps) {
  // Determine whether to show a pulse dot automatically for presence variants
  const showPulse =
    pulse ||
    variant === "online" ||
    variant === "away" ||
    variant === "unread"

  if (asChild) {
    return (
      <Slot.Root
        data-slot="badge"
        data-variant={variant}
        className={cn(badgeVariants({ variant }), className)}
        {...(props as React.ComponentProps<"span">)}
      >
        {children}
      </Slot.Root>
    )
  }

  return (
    <motion.span
      data-slot="badge"
      data-variant={variant}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className={cn(badgeVariants({ variant }), className)}
      {...(props as HTMLMotionProps<"span">)}
    >
      {showPulse && <PulseDot variant={variant} />}
      {children}
    </motion.span>
  )
}

export { Badge, badgeVariants }
