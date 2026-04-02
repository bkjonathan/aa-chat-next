import type { NextConfig } from "next"
// @ts-expect-error — next-pwa lacks TypeScript declarations
import withPWA from "next-pwa"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.amazonaws.com" },
      { protocol: "https", hostname: "**.cloudinary.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "cdn.discordapp.com" },
    ],
  },

  env: {
    NEXT_PUBLIC_API_URL:    process.env.NEXT_PUBLIC_API_URL    ?? "http://localhost:3002/api/v1/",
    NEXT_PUBLIC_WS_URL:     process.env.NEXT_PUBLIC_WS_URL     ?? "http://localhost:3001",
    NEXT_PUBLIC_APP_URL:    process.env.NEXT_PUBLIC_APP_URL    ?? "http://localhost:3000",
    NEXT_PUBLIC_VAPID_KEY:  process.env.NEXT_PUBLIC_VAPID_KEY  ?? "",
  },

  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "@radix-ui/react-slot"],
  },
}

const isDev = process.env.NODE_ENV === "development"

export default isDev
  ? nextConfig
  : withPWA({
      dest:    "public",
      register: true,
      skipWaiting: true,
      runtimeCaching: [],
    })(nextConfig)
