import { create } from "zustand"

import type { Notification } from "@/types"

interface NotificationState {
  notifications:  Notification[]
  unreadCount:    number

  setNotifications:  (notifications: Notification[]) => void
  addNotification:   (notification: Notification) => void
  markRead:          (id: string) => void
  markAllRead:       () => void
  remove:            (id: string) => void
}

export const useNotificationStore = create<NotificationState>()((set) => ({
  notifications: [],
  unreadCount:   0,

  setNotifications: (notifications) =>
    set({
      notifications,
      unreadCount: notifications.filter((n) => !n.isRead).length,
    }),

  addNotification: (notification) =>
    set((s) => ({
      notifications: [notification, ...s.notifications],
      unreadCount:   s.unreadCount + (notification.isRead ? 0 : 1),
    })),

  markRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true, readAt: new Date().toISOString() } : n,
      ),
      unreadCount: Math.max(0, s.unreadCount - 1),
    })),

  markAllRead: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({
        ...n,
        isRead: true,
        readAt: n.readAt ?? new Date().toISOString(),
      })),
      unreadCount: 0,
    })),

  remove: (id) =>
    set((s) => {
      const target = s.notifications.find((n) => n.id === id)
      return {
        notifications: s.notifications.filter((n) => n.id !== id),
        unreadCount:   target && !target.isRead
          ? Math.max(0, s.unreadCount - 1)
          : s.unreadCount,
      }
    }),
}))
