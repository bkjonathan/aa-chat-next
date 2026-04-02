"use client"

import * as React from "react"
import { ScrollArea as ScrollAreaPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

// ─── ScrollArea ───────────────────────────────────────────────────────────────

function ScrollArea({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.Root>) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn("relative overflow-hidden", className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className={cn(
          "size-full rounded-[inherit]",
          "transition-[color,box-shadow] outline-none",
          "focus-visible:ring-2 focus-visible:ring-indigo-500/50 focus-visible:ring-offset-1"
        )}
      >
        {children}
      </ScrollAreaPrimitive.Viewport>

      {/* Vertical scrollbar */}
      <ScrollBar orientation="vertical" />
      {/* Horizontal scrollbar */}
      <ScrollBar orientation="horizontal" />

      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  )
}

// ─── ScrollBar — invisible until hover ───────────────────────────────────────

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>) {
  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn(
        // Layout
        "flex touch-none select-none",
        // Invisible track — only the thumb shows on hover
        "bg-transparent",
        // Smooth fade-in/out
        "transition-all duration-300",
        // Default: nearly invisible
        "opacity-0 hover:opacity-100",
        // Scrollbar itself triggers visibility too
        "data-[state=visible]:opacity-100",
        // Orientation-specific sizing — very thin 2px track
        orientation === "vertical" && [
          "h-full w-[6px] border-l border-l-transparent p-[2px]",
        ],
        orientation === "horizontal" && [
          "h-[6px] flex-col border-t border-t-transparent p-[2px]",
        ],
        className
      )}
      {...props}
    >
      <ScrollAreaPrimitive.ScrollAreaThumb
        data-slot="scroll-area-thumb"
        className={cn(
          "relative flex-1 rounded-full",
          // Translucent white thumb — 2px effective width via padding above
          "bg-white/20",
          "transition-colors duration-200",
          "hover:bg-white/35",
          // Ensure thumb never disappears entirely on drag
          "active:bg-white/40"
        )}
      />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  )
}

export { ScrollArea, ScrollBar }
