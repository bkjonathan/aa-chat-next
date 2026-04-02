import * as React from "react"
import { cn } from "@/lib/utils"

// ─── Skeleton ─────────────────────────────────────────────────────────────────

export interface SkeletonProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Rounded pill shape — useful for text lines */
  pill?: boolean
  /** Full circle — useful for avatar placeholders */
  circle?: boolean
}

function Skeleton({ className, pill = false, circle = false, ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        // Glass tint base
        "relative overflow-hidden",
        "bg-[linear-gradient(135deg,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0.02)_100%)]",
        "border border-white/6",
        // Shape
        circle ? "rounded-full" : pill ? "rounded-full" : "rounded-lg",
        // Shimmer sweep overlay
        "before:absolute before:inset-0",
        "before:bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.07)_40%,rgba(255,255,255,0.13)_50%,rgba(255,255,255,0.07)_60%,transparent_100%)]",
        "before:bg-[length:200%_100%]",
        "before:animate-shimmer",
        className
      )}
      {...props}
    />
  )
}

// ─── Preset skeleton shapes ───────────────────────────────────────────────────

function SkeletonText({ className, lines = 3, ...props }: SkeletonProps & { lines?: number }) {
  return (
    <div className={cn("flex flex-col gap-2", className)} {...props}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          pill
          // Last line shorter for a natural text look
          style={{ width: i === lines - 1 ? "65%" : "100%" }}
          className="h-3"
        />
      ))}
    </div>
  )
}

function SkeletonAvatar({ size = "md", className }: { size?: "xs" | "sm" | "md" | "lg" | "xl"; className?: string }) {
  const SIZE = { xs: "size-5", sm: "size-6", md: "size-8", lg: "size-10", xl: "size-12" }
  return <Skeleton circle className={cn(SIZE[size], className)} />
}

function SkeletonButton({ className }: { className?: string }) {
  return <Skeleton className={cn("h-9 w-24 rounded-xl", className)} />
}

function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-2xl border border-white/8 p-4",
        "bg-[linear-gradient(135deg,rgba(255,255,255,0.04)_0%,rgba(255,255,255,0.01)_100%)]",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <SkeletonAvatar />
        <div className="flex flex-col gap-1.5 flex-1">
          <Skeleton pill className="h-3 w-28" />
          <Skeleton pill className="h-2.5 w-20 opacity-70" />
        </div>
      </div>
      <SkeletonText lines={3} />
    </div>
  )
}

function SkeletonMessage({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-start gap-3 px-4 py-2", className)}>
      <SkeletonAvatar />
      <div className="flex flex-col gap-2 flex-1">
        <div className="flex items-center gap-2">
          <Skeleton pill className="h-3 w-20" />
          <Skeleton pill className="h-2.5 w-10 opacity-50" />
        </div>
        <SkeletonText lines={2} />
      </div>
    </div>
  )
}

export { Skeleton, SkeletonText, SkeletonAvatar, SkeletonButton, SkeletonCard, SkeletonMessage }
