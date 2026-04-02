"use client"

import { Toaster as Sonner, type ToasterProps } from "sonner"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  CheckmarkCircle02Icon,
  InformationCircleIcon,
  Alert02Icon,
  MultiplicationSignCircleIcon,
  Loading03Icon,
} from "@hugeicons/core-free-icons"

// ─── Glass Toaster ────────────────────────────────────────────────────────────

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="dark"
      position="bottom-right"
      className="toaster group"
      gap={8}
      icons={{
        success: (
          <HugeiconsIcon
            icon={CheckmarkCircle02Icon}
            strokeWidth={2}
            className="size-4 text-emerald-400"
          />
        ),
        info: (
          <HugeiconsIcon
            icon={InformationCircleIcon}
            strokeWidth={2}
            className="size-4 text-indigo-400"
          />
        ),
        warning: (
          <HugeiconsIcon
            icon={Alert02Icon}
            strokeWidth={2}
            className="size-4 text-amber-400"
          />
        ),
        error: (
          <HugeiconsIcon
            icon={MultiplicationSignCircleIcon}
            strokeWidth={2}
            className="size-4 text-red-400"
          />
        ),
        loading: (
          <HugeiconsIcon
            icon={Loading03Icon}
            strokeWidth={2}
            className="size-4 animate-spin text-white/50"
          />
        ),
      }}
      toastOptions={{
        classNames: {
          toast: [
            // Glass surface
            "!bg-[rgba(10,8,24,0.90)]",
            "!border !border-white/12",
            "!backdrop-blur-2xl",
            "![box-shadow:0_8px_40px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.04),inset_0_1px_0_rgba(255,255,255,0.08)]",
            "!rounded-xl",
            // Text
            "!text-white/90 !text-sm",
            // Slide-in from right (handled by sonner internally, we just style)
          ].join(" "),
          title:       "!text-white !font-medium !text-sm",
          description: "!text-white/55 !text-xs",
          actionButton:
            "!bg-indigo-500/20 !text-indigo-300 !border !border-indigo-500/30 !rounded-lg !text-xs hover:!bg-indigo-500/35",
          cancelButton:
            "!bg-white/8 !text-white/55 !border !border-white/10 !rounded-lg !text-xs hover:!bg-white/14",
          closeButton:
            "!bg-white/8 !border !border-white/10 !text-white/40 hover:!text-white/70 !rounded-lg",
          // Variant-specific left accent border via box-shadow
          success:
            "![box-shadow:0_8px_40px_rgba(0,0,0,0.6),inset_3px_0_0_rgba(52,211,153,0.7),inset_0_1px_0_rgba(255,255,255,0.08)]",
          error:
            "![box-shadow:0_8px_40px_rgba(0,0,0,0.6),inset_3px_0_0_rgba(248,113,113,0.7),inset_0_1px_0_rgba(255,255,255,0.08)]",
          info:
            "![box-shadow:0_8px_40px_rgba(0,0,0,0.6),inset_3px_0_0_rgba(99,102,241,0.7),inset_0_1px_0_rgba(255,255,255,0.08)]",
          warning:
            "![box-shadow:0_8px_40px_rgba(0,0,0,0.6),inset_3px_0_0_rgba(251,191,36,0.7),inset_0_1px_0_rgba(255,255,255,0.08)]",
        },
      }}
      style={
        {
          // Override sonner CSS vars — all set via classNames above but keep
          // these as safe fallbacks
          "--normal-bg":     "rgba(10,8,24,0.90)",
          "--normal-border": "rgba(255,255,255,0.12)",
          "--normal-text":   "rgba(255,255,255,0.90)",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
