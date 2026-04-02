'use client'

import { useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/src/store/auth.store'

export function useAuth() {
  const router = useRouter()
  const store = useAuthStore()

  const login = useCallback(
    async (email: string, password: string) => {
      await store.login(email, password)
      router.push('/chat')
    },
    [store, router],
  )

  const register = useCallback(
    async (data: {
      username: string
      email: string
      password: string
      displayName?: string
    }) => {
      await store.register(data)
      router.push('/chat')
    },
    [store, router],
  )

  const logout = useCallback(async () => {
    await store.logout()
    router.push('/login')
  }, [store, router])

  return {
    user: store.user,
    isAuthenticated: store.isAuthenticated,
    isLoading: store.isLoading,
    error: store.error,
    clearError: store.clearError,
    login,
    register,
    logout,
  }
}
