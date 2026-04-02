import { useCallback, useRef } from "react"

interface UseInfiniteScrollOptions {
  onLoadMore: () => void
  hasMore:    boolean
  isLoading:  boolean
  threshold?: number
}

export function useInfiniteScroll({
  onLoadMore,
  hasMore,
  isLoading,
  threshold = 200,
}: UseInfiniteScrollOptions) {
  const observerRef = useRef<IntersectionObserver | null>(null)

  const sentinelRef = useCallback(
    (node: HTMLElement | null) => {
      if (isLoading) return
      if (observerRef.current) observerRef.current.disconnect()

      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && hasMore && !isLoading) {
            onLoadMore()
          }
        },
        { rootMargin: `${threshold}px` },
      )

      if (node) observerRef.current.observe(node)
    },
    [isLoading, hasMore, onLoadMore, threshold],
  )

  return { sentinelRef }
}
