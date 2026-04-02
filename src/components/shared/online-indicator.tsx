import { cn } from "@/lib/utils"

interface OnlineIndicatorProps {
  isOnline:  boolean
  size?:     "sm" | "md" | "lg"
  className?: string
}

const sizes = {
  sm: "h-1.5 w-1.5",
  md: "h-2 w-2",
  lg: "h-2.5 w-2.5",
}

export function OnlineIndicator({
  isOnline,
  size = "md",
  className,
}: OnlineIndicatorProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-full",
        sizes[size],
        isOnline
          ? "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]"
          : "bg-muted-foreground",
        className,
      )}
      aria-label={isOnline ? "Online" : "Offline"}
    />
  )
}
