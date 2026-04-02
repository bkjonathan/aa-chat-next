"use client"

import { useMutation } from "@tanstack/react-query"
import { useRouter } from "next/navigation"

import { api, setTokens as syncTokens } from "@/lib/api"
import type { AuthResponse } from "@/types"
import { useAuthStore } from "@/src/store/auth.store"

export function useLogin() {
  const { setUser, setTokens } = useAuthStore()
  const router = useRouter()

  return useMutation({
    mutationFn: async (credentials: { email: string; password: string }) => {
      const { data } = await api.post<AuthResponse>("/auth/login", credentials)
      return data
    },
    onSuccess: ({ user, tokens }) => {
      syncTokens(tokens)
      setUser(user)
      setTokens(tokens.accessToken, tokens.refreshToken)
      router.push("/")
    },
  })
}

export function useRegister() {
  const { setUser, setTokens } = useAuthStore()
  const router = useRouter()

  return useMutation({
    mutationFn: async (payload: {
      email: string
      password: string
      username: string
      displayName: string
    }) => {
      const { data } = await api.post<AuthResponse>("/auth/register", payload)
      return data
    },
    onSuccess: ({ user, tokens }) => {
      syncTokens(tokens)
      setUser(user)
      setTokens(tokens.accessToken, tokens.refreshToken)
      router.push("/")
    },
  })
}

export function useLogout() {
  const { logout } = useAuthStore()
  const router = useRouter()

  return useMutation({
    mutationFn: async () => {
      await api.post("/auth/logout")
    },
    onSettled: () => {
      logout().then(() => router.push("/login"))
    },
  })
}
