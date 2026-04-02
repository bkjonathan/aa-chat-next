import { cn, getGradient, getInitials } from "@/lib/utils"
import type { User } from "@/types"

interface UserAvatarProps {
  user:       Pick<User, "id" | "displayName" | "avatarUrl" | "isOnline">
  size?:      "xs" | "sm" | "md" | "lg" | "xl"
  showStatus?: boolean
  className?: string
}

const sizes = {
  xs: "h-5 w-5 text-[9px]",
  sm: "h-7 w-7 text-[10px]",
  md: "h-8 w-8 text-xs",
  lg: "h-10 w-10 text-sm",
  xl: "h-14 w-14 text-base",
}

const statusSizes = {
  xs: "h-1.5 w-1.5 bottom-0 right-0",
  sm: "h-2 w-2 bottom-0 right-0",
  md: "h-2 w-2 bottom-0 right-0",
  lg: "h-2.5 w-2.5 bottom-0 right-0",
  xl: "h-3 w-3 bottom-0.5 right-0.5",
}

export function UserAvatar({
  user,
  size = "md",
  showStatus = false,
  className,
}: UserAvatarProps) {
  const gradient = getGradient(user.id)

  return (
    <div className={cn("relative inline-flex flex-shrink-0", className)}>
      <div
        className={cn(
          "flex items-center justify-center rounded-full font-semibold text-white",
          sizes[size],
          gradient,
        )}
      >
        {user.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.avatarUrl}
            alt={user.displayName}
            className="h-full w-full rounded-full object-cover"
          />
        ) : (
          getInitials(user.displayName)
        )}
      </div>

      {showStatus && (
        <span
          className={cn(
            "absolute rounded-full border-2 border-background",
            statusSizes[size],
            user.isOnline ? "bg-emerald-400" : "bg-muted-foreground",
          )}
        />
      )}
    </div>
  )
}
