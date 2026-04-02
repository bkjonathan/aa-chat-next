"use client"

import * as React from "react"
import { motion, type HTMLMotionProps } from "framer-motion"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

// ─── Variants ────────────────────────────────────────────────────────────────

const buttonVariants = cva(
  [
    // Base
    "group/button relative inline-flex shrink-0 items-center justify-center gap-2",
    "rounded-xl text-sm font-medium whitespace-nowrap select-none",
    "transition-all duration-200 outline-none",
    // Focus ring
    "focus-visible:ring-2 focus-visible:ring-indigo-500/60 focus-visible:ring-offset-1 focus-visible:ring-offset-transparent",
    // Disabled
    "disabled:pointer-events-none disabled:opacity-40",
    // Icon children
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        /** Indigo → violet gradient with glow on hover — primary CTAs */
        primary: [
          "bg-gradient-to-br from-indigo-500 to-violet-600 text-white",
          "border border-indigo-400/30",
          "shadow-[0_2px_12px_rgba(99,102,241,0.3)]",
          "hover:from-indigo-400 hover:to-violet-500",
          "hover:shadow-[0_4px_28px_rgba(99,102,241,0.55),0_0_48px_rgba(99,102,241,0.2)]",
        ],
        /** Default glass surface */
        default: [
          "bg-white/8 text-white/90 border border-white/12",
          "backdrop-blur-sm",
          "hover:bg-white/14 hover:border-white/22 hover:text-white",
          "shadow-[0_2px_8px_rgba(0,0,0,0.3)]",
        ],
        /** Ghost — translucent glass hover state, no resting border */
        ghost: [
          "text-white/70 border border-transparent",
          "hover:bg-white/8 hover:text-white hover:border-white/10 hover:backdrop-blur-sm",
        ],
        /** Outline — thin glass border */
        outline: [
          "border border-white/15 bg-transparent text-white/80",
          "hover:bg-white/8 hover:text-white hover:border-white/25 hover:backdrop-blur-sm",
        ],
        /** Red glow destructive */
        destructive: [
          "bg-red-500/12 text-red-400 border border-red-500/25",
          "hover:bg-red-500/22 hover:border-red-500/45",
          "hover:shadow-[0_0_20px_rgba(239,68,68,0.4),0_0_48px_rgba(239,68,68,0.15)]",
          "focus-visible:ring-red-500/60",
        ],
        /** Muted secondary */
        secondary: [
          "bg-white/6 text-white/70 border border-white/8",
          "hover:bg-white/10 hover:text-white/90 hover:border-white/16",
        ],
        /** Text link */
        link: "text-indigo-400 underline-offset-4 hover:underline hover:text-indigo-300 rounded-none",
      },
      size: {
        default: "h-9 px-4 py-2",
        xs:      "h-7 gap-1 rounded-lg px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        sm:      "h-8 gap-1.5 rounded-lg px-3 text-xs",
        lg:      "h-11 px-6 text-base rounded-2xl",
        xl:      "h-12 px-8 text-base rounded-2xl",
        // Icon-only
        icon:    "size-9 rounded-xl",
        "icon-xs": "size-7 rounded-lg [&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm": "size-8 rounded-lg",
        "icon-lg": "size-11 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ButtonProps
  extends React.ComponentPropsWithoutRef<"button">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  /** Shows a spinning loader and disables the button */
  loading?: boolean
}

// ─── Spinner ─────────────────────────────────────────────────────────────────

function Spinner() {
  return (
    <svg
      className="size-4 animate-spin"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  )
}

// ─── Component ───────────────────────────────────────────────────────────────

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading

  // asChild: use Slot to merge props onto whatever child element is provided
  if (asChild) {
    return (
      <Slot.Root
        data-slot="button"
        data-variant={variant}
        data-size={size}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {children}
      </Slot.Root>
    )
  }

  return (
    <motion.button
      data-slot="button"
      data-variant={variant}
      data-size={size}
      disabled={isDisabled}
      // Tap scale — feel free on primary, subtle on others
      whileTap={!isDisabled ? { scale: variant === "primary" ? 0.95 : 0.97 } : undefined}
      transition={{ duration: 0.12, ease: "easeOut" }}
      className={cn(buttonVariants({ variant, size }), className)}
      // motion.button accepts HTMLButtonElement props
      {...(props as HTMLMotionProps<"button">)}
    >
      {loading && <Spinner />}
      {children}
    </motion.button>
  )
}

export { Button, buttonVariants }
