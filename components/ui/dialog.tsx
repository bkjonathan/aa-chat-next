"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { motion, AnimatePresence } from "framer-motion"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"

// ─── Open state context ───────────────────────────────────────────────────────
// Lets DialogContent drive AnimatePresence without prop drilling

const DialogOpenContext = React.createContext<boolean>(false)

// ─── Dialog root — tracks open state and provides to children ────────────────

function Dialog({
  open: controlledOpen,
  defaultOpen,
  onOpenChange,
  children,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>) {
  const isControlled = controlledOpen !== undefined
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(
    defaultOpen ?? false
  )

  const open = isControlled ? (controlledOpen as boolean) : uncontrolledOpen

  const handleChange = React.useCallback(
    (v: boolean) => {
      if (!isControlled) setUncontrolledOpen(v)
      onOpenChange?.(v)
    },
    [isControlled, onOpenChange]
  )

  return (
    <DialogOpenContext.Provider value={open}>
      <DialogPrimitive.Root
        data-slot="dialog"
        open={open}
        onOpenChange={handleChange}
        {...props}
      >
        {children}
      </DialogPrimitive.Root>
    </DialogOpenContext.Provider>
  )
}

// ─── Primitives (pass-through) ────────────────────────────────────────────────

function DialogTrigger(
  props: React.ComponentProps<typeof DialogPrimitive.Trigger>
) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal(
  props: React.ComponentProps<typeof DialogPrimitive.Portal>
) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogClose(
  props: React.ComponentProps<typeof DialogPrimitive.Close>
) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

// ─── Overlay — full backdrop blur ────────────────────────────────────────────

function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 z-50",
        "bg-black/55 backdrop-blur-xl [-webkit-backdrop-filter:blur(20px)]",
        className
      )}
      {...props}
    />
  )
}

// ─── Content — slide-up + fade with AnimatePresence ──────────────────────────

export interface DialogContentProps
  extends React.ComponentProps<typeof DialogPrimitive.Content> {
  showCloseButton?: boolean
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogContentProps) {
  const open = React.useContext(DialogOpenContext)

  return (
    <DialogPortal>
      {/* AnimatePresence wraps both overlay and panel for coordinated exit */}
      <AnimatePresence>
        {open && (
          <>
            {/* Animated backdrop */}
            <motion.div
              key="dialog-overlay"
              className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xl [-webkit-backdrop-filter:blur(20px)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />

            {/* Radix Content handles focus trap + aria-modal */}
            <DialogPrimitive.Content
              key="dialog-content"
              forceMount
              data-slot="dialog-content"
              className={cn(
                "fixed inset-0 z-50 flex items-center justify-center p-4",
                "outline-none",
                "data-[state=closed]:pointer-events-none"
              )}
              {...props}
            >
              {/* Animated glass panel */}
              <motion.div
                key="dialog-panel"
                initial={{ opacity: 0, y: 24, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.97 }}
                transition={{ duration: 0.24, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={cn(
                  // Glass modal surface
                  "relative w-full max-w-lg overflow-hidden",
                  "rounded-2xl",
                  "bg-[linear-gradient(135deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.06)_100%)]",
                  "border border-white/20",
                  "backdrop-blur-3xl [-webkit-backdrop-filter:blur(48px)]",
                  "shadow-[0_16px_64px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.04),inset_0_1px_0_rgba(255,255,255,0.14)]",
                  "p-6",
                  className
                )}
              >
                {/* Top-edge highlight */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />

                {/* Glow overlay */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(ellipse_80%_40%_at_50%_0%,rgba(99,102,241,0.08)_0%,transparent_70%)]"
                />

                <div className="relative z-10 flex flex-col gap-4">
                  {children}
                </div>

                {showCloseButton && (
                  <DialogPrimitive.Close asChild>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="absolute top-3 right-3 text-white/50 hover:text-white"
                    >
                      <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />
                      <span className="sr-only">Close</span>
                    </Button>
                  </DialogPrimitive.Close>
                )}
              </motion.div>
            </DialogPrimitive.Content>
          </>
        )}
      </AnimatePresence>
    </DialogPortal>
  )
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-1.5 text-left", className)}
      {...props}
    />
  )
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & { showCloseButton?: boolean }) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2 border-t border-white/8 pt-4 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close asChild>
          <Button variant="outline">Close</Button>
        </DialogPrimitive.Close>
      )}
    </div>
  )
}

function DialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-base font-semibold text-white", className)}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("text-sm leading-relaxed text-white/55", className)}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
