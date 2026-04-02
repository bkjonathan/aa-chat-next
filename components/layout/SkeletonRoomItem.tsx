import { Skeleton } from "@/components/ui/skeleton"

export function SkeletonRoomItem() {
  return (
    <div className="flex items-center gap-3 h-[52px] px-2.5 mx-1.5 mb-0.5 rounded-[10px]">
      <Skeleton className="h-8 w-8 rounded-full flex-shrink-0 bg-white/10" />
      <div className="flex flex-col gap-1.5 flex-1 overflow-hidden">
        <Skeleton className="h-3.5 w-3/4 bg-white/10" />
        <Skeleton className="h-2.5 w-1/2 bg-white/10" />
      </div>
    </div>
  )
}
