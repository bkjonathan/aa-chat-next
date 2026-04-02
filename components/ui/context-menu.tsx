"use client"

import * as React from "react"
import { ContextMenu as ContextMenuPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

// ─── Shared glass surface styles ─────────────────────────────────────────────

const GLASS_CONTENT = [
  "z-50 min-w-40 overflow-hidden rounded-xl p-1",
  "bg-[rgba(10,8,24,0.92)] border border-white/12",
  "backdrop-blur-2xl [-webkit-backdrop-filter:blur(32px)]",
  "shadow-[0_8px_40px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.04),inset_0_1px_0_rgba(255,255,255,0.08)]",
  "text-white/85",
  // Scale + fade entrance
  "origin-(--radix-context-menu-content-transform-origin)",
  "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95",
  "data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
  "data-[side=bottom]:slide-in-from-top-1 data-[side=top]:slide-in-from-bottom-1",
  "data-[side=left]:slide-in-from-right-1 data-[side=right]:slide-in-from-left-1",
  "duration-150",
] as const

const GLASS_ITEM = [
  "group/context-menu-item relative flex cursor-default items-center gap-2",
  "rounded-lg px-3 py-2 text-sm text-white/75",
  "outline-none select-none transition-colors duration-100",
  // Hover / focus — indigo tint
  "focus:bg-indigo-500/15 focus:text-white",
  "data-highlighted:bg-indigo-500/15 data-highlighted:text-white",
  "data-disabled:pointer-events-none data-disabled:opacity-40",
  "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
] as const

// ─── Root ─────────────────────────────────────────────────────────────────────

function ContextMenu(
  props: React.ComponentProps<typeof ContextMenuPrimitive.Root>
) {
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />
}

function ContextMenuTrigger({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Trigger>) {
  return (
    <ContextMenuPrimitive.Trigger
      data-slot="context-menu-trigger"
      className={cn("select-none", className)}
      {...props}
    />
  )
}

function ContextMenuGroup(
  props: React.ComponentProps<typeof ContextMenuPrimitive.Group>
) {
  return (
    <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />
  )
}

function ContextMenuPortal(
  props: React.ComponentProps<typeof ContextMenuPrimitive.Portal>
) {
  return (
    <ContextMenuPrimitive.Portal data-slot="context-menu-portal" {...props} />
  )
}

function ContextMenuSub(
  props: React.ComponentProps<typeof ContextMenuPrimitive.Sub>
) {
  return <ContextMenuPrimitive.Sub data-slot="context-menu-sub" {...props} />
}

function ContextMenuRadioGroup(
  props: React.ComponentProps<typeof ContextMenuPrimitive.RadioGroup>
) {
  return (
    <ContextMenuPrimitive.RadioGroup
      data-slot="context-menu-radio-group"
      {...props}
    />
  )
}

// ─── Content ─────────────────────────────────────────────────────────────────

function ContextMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Content>) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Content
        data-slot="context-menu-content"
        className={cn(GLASS_CONTENT, className)}
        {...props}
      >
        {/* Top-edge specular */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-xl bg-gradient-to-r from-transparent via-white/12 to-transparent"
        />
        {props.children}
      </ContextMenuPrimitive.Content>
    </ContextMenuPrimitive.Portal>
  )
}

// ─── Item ─────────────────────────────────────────────────────────────────────

function ContextMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <ContextMenuPrimitive.Item
      data-slot="context-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        GLASS_ITEM,
        "data-inset:pl-8",
        variant === "destructive" && [
          "text-red-400",
          "focus:bg-red-500/15 focus:text-red-300",
          "data-highlighted:bg-red-500/15 data-highlighted:text-red-300",
          "[&_svg]:text-red-400 focus:[&_svg]:text-red-300",
        ],
        className
      )}
      {...props}
    />
  )
}

// ─── Sub trigger ─────────────────────────────────────────────────────────────

function ContextMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.SubTrigger
      data-slot="context-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        GLASS_ITEM,
        "data-inset:pl-8 data-open:bg-indigo-500/15 data-open:text-white",
        className
      )}
      {...props}
    >
      {children}
      <HugeiconsIcon
        icon={ArrowRight01Icon}
        strokeWidth={2}
        className="ml-auto size-3.5 text-white/35"
      />
    </ContextMenuPrimitive.SubTrigger>
  )
}

// ─── Sub content ─────────────────────────────────────────────────────────────

function ContextMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.SubContent>) {
  return (
    <ContextMenuPrimitive.SubContent
      data-slot="context-menu-sub-content"
      className={cn(
        GLASS_CONTENT,
        "origin-(--radix-context-menu-content-transform-origin)",
        className
      )}
      {...props}
    />
  )
}

// ─── Checkbox item ────────────────────────────────────────────────────────────

function ContextMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.CheckboxItem> & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      data-slot="context-menu-checkbox-item"
      data-inset={inset}
      className={cn(GLASS_ITEM, "pr-8 pl-3 data-inset:pl-8", className)}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute right-2.5 flex items-center justify-center">
        <ContextMenuPrimitive.ItemIndicator>
          <HugeiconsIcon
            icon={Tick02Icon}
            strokeWidth={2}
            className="size-3.5 text-indigo-400"
          />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  )
}

// ─── Radio item ───────────────────────────────────────────────────────────────

function ContextMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.RadioItem> & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.RadioItem
      data-slot="context-menu-radio-item"
      data-inset={inset}
      className={cn(GLASS_ITEM, "pr-8 pl-3 data-inset:pl-8", className)}
      {...props}
    >
      <span className="pointer-events-none absolute right-2.5 flex items-center justify-center">
        <ContextMenuPrimitive.ItemIndicator>
          <HugeiconsIcon
            icon={Tick02Icon}
            strokeWidth={2}
            className="size-3.5 text-indigo-400"
          />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  )
}

// ─── Label ────────────────────────────────────────────────────────────────────

function ContextMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.Label
      data-slot="context-menu-label"
      data-inset={inset}
      className={cn(
        "px-3 py-1.5 text-xs font-medium text-white/35 uppercase tracking-wider",
        "data-inset:pl-8",
        className
      )}
      {...props}
    />
  )
}

// ─── Separator ────────────────────────────────────────────────────────────────

function ContextMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Separator>) {
  return (
    <ContextMenuPrimitive.Separator
      data-slot="context-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-white/8", className)}
      {...props}
    />
  )
}

// ─── Shortcut ─────────────────────────────────────────────────────────────────

function ContextMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="context-menu-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-white/30",
        "group-data-[highlighted]/context-menu-item:text-white/50",
        className
      )}
      {...props}
    />
  )
}

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
}
