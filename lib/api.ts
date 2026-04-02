import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios"

import type { AuthTokens } from "@/types"

// ─── Axios Instance ───────────────────────────────────────────────────────────

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api",
  timeout: 15_000,
  headers: {
    "Content-Type": "application/json",
  },
})

// ─── Token helpers (localStorage-safe for SSR) ────────────────────────────────

function getAccessToken(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem("access_token")
}

function getRefreshToken(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem("refresh_token")
}

export function setTokens(tokens: AuthTokens): void {
  localStorage.setItem("access_token", tokens.accessToken)
  localStorage.setItem("refresh_token", tokens.refreshToken)
}

export function clearTokens(): void {
  localStorage.removeItem("access_token")
  localStorage.removeItem("refresh_token")
}

// ─── Request Interceptor — attach Authorization header ────────────────────────

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAccessToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error: AxiosError) => Promise.reject(error),
)

// ─── Response Interceptor — handle 401 with token refresh ────────────────────

let isRefreshing = false
let failedQueue: Array<{
  resolve: (token: string) => void
  reject: (error: unknown) => void
}> = []

function processQueue(error: unknown, token: string | null = null) {
  failedQueue.forEach((p) => {
    if (error) p.reject(error)
    else p.resolve(token!)
  })
  failedQueue = []
}

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean
    }

    if (error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(normalizeError(error))
    }

    if (isRefreshing) {
      return new Promise<string>((resolve, reject) => {
        failedQueue.push({ resolve, reject })
      })
        .then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`
          return api(originalRequest)
        })
        .catch((err) => Promise.reject(err))
    }

    originalRequest._retry = true
    isRefreshing = true

    const refreshToken = getRefreshToken()
    if (!refreshToken) {
      clearTokens()
      processQueue(new Error("No refresh token"), null)
      isRefreshing = false
      return Promise.reject(normalizeError(error))
    }

    try {
      const { data } = await axios.post<AuthTokens>(
        `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api"}/auth/refresh`,
        { refreshToken },
      )

      setTokens(data)
      processQueue(null, data.accessToken)
      originalRequest.headers.Authorization = `Bearer ${data.accessToken}`
      return api(originalRequest)
    } catch (refreshError) {
      clearTokens()
      processQueue(refreshError, null)
      // Redirect to login on refresh failure
      if (typeof window !== "undefined") {
        window.location.href = "/login"
      }
      return Promise.reject(normalizeError(error))
    } finally {
      isRefreshing = false
    }
  },
)

// ─── Error normalisation ──────────────────────────────────────────────────────

export interface NormalizedError {
  message: string
  statusCode: number
  details?: Record<string, string[]>
}

export function normalizeError(error: unknown): NormalizedError {
  if (axios.isAxiosError(error) && error.response) {
    const data = error.response.data as {
      message?: string | string[]
      error?: string
      statusCode?: number
      details?: Record<string, string[]>
    }
    return {
      statusCode: data.statusCode ?? error.response.status,
      message:    Array.isArray(data.message)
        ? data.message.join(", ")
        : (data.message ?? data.error ?? "An error occurred"),
      details: data.details,
    }
  }
  if (error instanceof Error) {
    return { statusCode: 0, message: error.message }
  }
  return { statusCode: 0, message: "An unexpected error occurred" }
}
