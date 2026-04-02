"use client"

import { useEffect } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { api } from "@/lib/api"
import { socketOn } from "@/lib/socket"
import type { Notification, PaginatedResponse } from "@/types"
import { useNotificationStore } from "@/src/store/notification.store"

const notificationKeys = {
  all:  () => ["notifications"] as const,
  list: () => [...notificationKeys.all(), "list"] as const,
}

export function useNotifications() {
  const { setNotifications, addNotification } = useNotificationStore()
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: notificationKeys.list(),
    queryFn:  async () => {
      const { data } = await api.get<PaginatedResponse<Notification>>("/notifications")
      return data
    },
    onSuccess: (data: PaginatedResponse<Notification>) => setNotifications(data.data),
  } as Parameters<typeof useQuery>[0])

  useEffect(() => {
    const off = socketOn("notification:new", (notification) => {
      addNotification(notification)
      queryClient.invalidateQueries({ queryKey: notificationKeys.list() })
    })
    return off
  }, [addNotification, queryClient])

  return query
}

export function useMarkNotificationRead() {
  const { markRead } = useNotificationStore()
  const queryClient  = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      await api.patch(`/notifications/${id}/read`)
    },
    onSuccess: (_, id) => {
      markRead(id)
      queryClient.invalidateQueries({ queryKey: notificationKeys.list() })
    },
  })
}

export function useMarkAllNotificationsRead() {
  const { markAllRead } = useNotificationStore()
  const queryClient     = useQueryClient()

  return useMutation({
    mutationFn: async () => {
      await api.patch("/notifications/read-all")
    },
    onSuccess: () => {
      markAllRead()
      queryClient.invalidateQueries({ queryKey: notificationKeys.list() })
    },
  })
}
