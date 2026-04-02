"use client"

import * as React from "react"
import { motion, type HTMLMotionProps } from "framer-motion"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// ─── Variants ────────────────────────────────────────────────────────────────

const glassCardVariants = cva(
  "relative overflow-hidden rounded-2xl text-foreground",
  {
    variants: {
      variant: {
        /** Subtle glass surface — default card, sidebar panels */
        surface: [
          "bg-[linear-gradient(135deg,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0.02)_100%)]",
          "border border-white/10",
          "backdrop-blur-xl [-webkit-backdrop-filter:blur(24px)]",
          "shadow-[0_4px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08)]",
        ],
        /** Elevated glass — hover cards, popovers, secondary panels */
        elevated: [
          "bg-[linear-gradient(135deg,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0.04)_100%)]",
          "border border-white/15",
          "backdrop-blur-2xl [-webkit-backdrop-filter:blur(32px)]",
          "shadow-[0_8px_48px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.12)]",
        ],
        /** Modal glass — dialogs, drawers, full overlays */
        modal: [
          "bg-[linear-gradient(135deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.06)_100%)]",
          "border border-white/20",
          "backdrop-blur-3xl [-webkit-backdrop-filter:blur(48px)]",
          "shadow-[0_16px_64px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.15)]",
        ],
      },
      padding: {
        none: "",
        xs: "p-2",
        sm: "p-3",
        md: "p-4",
        lg: "p-6",
        xl: "p-8",
      },
    },
    defaultVariants: {
      variant: "surface",
      padding: "md",
    },
  }
)

// ─── Types ────────────────────────────────────────────────────────────────────

export interface GlassCardProps
  extends Omit<HTMLMotionProps<"div">, "variants">,
    VariantProps<typeof glassCardVariants> {
  /** Render an indigo or violet glowing border + inner gradient */
  glow?: boolean
  glowColor?: "indigo" | "violet"
  /** Skip the entrance animation (useful for server-rendered cards) */
  disableAnimation?: boolean
}

// ─── Animation ────────────────────────────────────────────────────────────────

const ENTER = {
  initial: { opacity: 0, y: 10, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] },
} as const

// ─── Component ───────────────────────────────────────────────────────────────

function GlassCard({
  className,
  variant,
  padding,
  glow = false,
  glowColor = "indigo",
  disableAnimation = false,
  children,
  ...props
}: GlassCardProps) {
  const motionProps = disableAnimation ? {} : ENTER

  return (
    <motion.div
      {...motionProps}
      data-slot="glass-card"
      data-variant={variant}
      className={cn(
        glassCardVariants({ variant, padding }),
        // Glow border + outer shadow override
        glow &&
          glowColor === "indigo" && [
            "border-indigo-500/30",
            "shadow-[0_0_24px_rgba(99,102,241,0.35),0_0_64px_rgba(99,102,241,0.12),0_8px_48px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.12)]",
          ],
        glow &&
          glowColor === "violet" && [
            "border-violet-500/30",
            "shadow-[0_0_24px_rgba(139,92,246,0.35),0_0_64px_rgba(139,92,246,0.12),0_8px_48px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.12)]",
          ],
        className
      )}
      {...props}
    >
      {/* Inner glow overlay */}
      {glow && (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 rounded-[inherit]",
            glowColor === "indigo" &&
              "bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(99,102,241,0.14)_0%,transparent_70%)]",
            glowColor === "violet" &&
              "bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(139,92,246,0.14)_0%,transparent_70%)]"
          )}
        />
      )}

      {/* Inset highlight line — top edge specular */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}

export { GlassCard, glassCardVariants }
