import type { Metadata, Viewport } from "next"
import { DM_Mono, DM_Sans } from "next/font/google"
import { Toaster } from "sonner"

import "./globals.css"
import { QueryProvider } from "@/src/providers/query-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const fontSans = DM_Sans({
  subsets:  ["latin"],
  variable: "--font-sans",
  display:  "swap",
})

const fontMono = DM_Mono({
  subsets:  ["latin"],
  variable: "--font-mono",
  weight:   ["400", "500"],
  display:  "swap",
})

export const metadata: Metadata = {
  title: {
    default:  "Chat App",
    template: "%s · Chat App",
  },
  description: "Real-time messaging application",
  manifest: "/manifest.json",
  appleWebApp: {
    capable:    true,
    statusBarStyle: "black-translucent",
    title:      "Chat App",
  },
}

export const viewport: Viewport = {
  themeColor:    "#0a0818",
  width:         "device-width",
  initialScale:  1,
  maximumScale:  1,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(fontSans.variable, fontMono.variable)}
    >
      <body className="antialiased font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <QueryProvider>
            {children}
          </QueryProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              classNames: {
                toast:       "glass border-glass-border text-foreground",
                description: "text-muted-foreground",
                actionButton: "bg-accent-500 text-white",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}
