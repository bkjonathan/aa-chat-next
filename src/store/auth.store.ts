import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import Cookies from 'js-cookie'

import { api, setTokens, clearTokens } from '@/lib/api'
import type { User } from '@/types'

// ─── Types ────────────────────────────────────────────────────────────────────

interface RegisterData {
  username: string
  email: string
  password: string
  displayName?: string
}

interface AuthState {
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null

  login: (email: string, password: string) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => Promise<void>
  refreshTokens: () => Promise<boolean>
  setUser: (user: User) => void
  setTokens: (accessToken: string, refreshToken: string) => void
  clearError: () => void
  updateUser: (data: Partial<User>) => void
}

// ─── Cookie helpers ───────────────────────────────────────────────────────────

const ACCESS_COOKIE = 'chatapp-access-token'

function syncAccessCookie(token: string | null) {
  if (token) {
    Cookies.set(ACCESS_COOKIE, token, { expires: 1 / 96, path: '/', sameSite: 'Lax' }) // 15 min
  } else {
    Cookies.remove(ACCESS_COOKIE, { path: '/' })
  }
}

// ─── Initial state ────────────────────────────────────────────────────────────

const initialState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      ...initialState,

      login: async (email, password) => {
        set({ isLoading: true, error: null })
        try {
          const { data } = await api.post('/auth/login', { email, password })
          const { user, accessToken, refreshToken } = data.data
          setTokens({ accessToken, refreshToken, expiresIn: 900 })
          syncAccessCookie(accessToken)
          set({ user, accessToken, refreshToken, isAuthenticated: true, isLoading: false })
        } catch (err: unknown) {
          const message =
            (err as { response?: { data?: { message?: string } } })?.response?.data?.message ??
            'Invalid email or password'
          set({ isLoading: false, error: message })
          throw new Error(message)
        }
      },

      register: async (data) => {
        set({ isLoading: true, error: null })
        try {
          const { data: res } = await api.post('/auth/register', data)
          const { user, accessToken, refreshToken } = res.data
          setTokens({ accessToken, refreshToken, expiresIn: 900 })
          syncAccessCookie(accessToken)
          set({ user, accessToken, refreshToken, isAuthenticated: true, isLoading: false })
        } catch (err: unknown) {
          const message =
            (err as { response?: { data?: { message?: string } } })?.response?.data?.message ??
            'Registration failed'
          set({ isLoading: false, error: message })
          throw new Error(message)
        }
      },

      logout: async () => {
        const { refreshToken } = get()
        try {
          if (refreshToken) await api.post('/auth/logout', { refreshToken })
        } catch {
          // silently ignore
        } finally {
          clearTokens()
          syncAccessCookie(null)
          set(initialState)
        }
      },

      refreshTokens: async () => {
        const { refreshToken } = get()
        if (!refreshToken) return false
        try {
          const { data } = await api.post('/auth/refresh', { refreshToken })
          const { accessToken: newAccess, refreshToken: newRefresh } = data.data
          setTokens({ accessToken: newAccess, refreshToken: newRefresh, expiresIn: 900 })
          syncAccessCookie(newAccess)
          set({ accessToken: newAccess, refreshToken: newRefresh })
          return true
        } catch {
          clearTokens()
          syncAccessCookie(null)
          set(initialState)
          return false
        }
      },

      setUser: (user) => set({ user }),

      setTokens: (accessToken, refreshToken) => {
        setTokens({ accessToken, refreshToken, expiresIn: 900 })
        syncAccessCookie(accessToken)
        set({ accessToken, refreshToken })
      },

      clearError: () => set({ error: null }),

      updateUser: (data) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...data } : null,
        })),
    }),
    {
      name: 'chatapp-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
)
