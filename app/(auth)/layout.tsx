'use client'

import { motion } from 'framer-motion'
import { OrbBackground } from '@/components/auth/OrbBackground'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative flex min-h-screen w-full overflow-hidden"
      style={{ background: '#0a0818' }}
    >
      <OrbBackground />

      {/* Left panel — branding (hidden on mobile) */}
      <div className="relative hidden flex-col items-center justify-center gap-8 p-12 lg:flex lg:w-[55%]">
        {/* Logo mark */}
        <div className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-bold text-white"
            style={{
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              boxShadow: '0 0 32px rgba(99,102,241,0.5)',
            }}
          >
            C
          </div>
          <span className="text-2xl font-semibold" style={{ color: 'rgba(255,255,255,0.9)' }}>
            ChatApp
          </span>
        </div>

        {/* Floating chat bubbles illustration */}
        <div className="relative w-full max-w-sm">
          <ChatIllustration />
        </div>

        {/* Tagline */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold" style={{ color: 'rgba(255,255,255,0.9)' }}>
            Where conversations flow
          </h2>
          <p className="mt-2 text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
            Real-time messaging with your team, beautifully designed.
          </p>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-2">
          {['⚡ Real-time', '🔒 End-to-end', '📁 File sharing', '🔔 Smart notifications'].map(
            (f) => (
              <span
                key={f}
                className="rounded-full px-3 py-1 text-xs font-medium"
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: 'rgba(255,255,255,0.6)',
                }}
              >
                {f}
              </span>
            ),
          )}
        </div>
      </div>

      {/* Divider */}
      <div
        className="hidden w-px self-stretch lg:block"
        style={{ background: 'rgba(255,255,255,0.07)' }}
      />

      {/* Right panel — form */}
      <div className="flex flex-1 flex-col items-center justify-center p-6">{children}</div>
    </div>
  )
}

const bubbles = [
  {
    text: 'Hey, the new design looks amazing! 🔥',
    align: 'left' as const,
    color: 'rgba(255,255,255,0.08)',
    delay: 0,
    avatar: 'SR',
    gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
  },
  {
    text: 'Shipped to production ✓',
    align: 'right' as const,
    color: 'rgba(99,102,241,0.25)',
    delay: 0.15,
    avatar: 'JD',
    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  },
  {
    text: "Glass UI is the future 👏 Can't wait to show the team",
    align: 'left' as const,
    color: 'rgba(255,255,255,0.08)',
    delay: 0.3,
    avatar: 'MK',
    gradient: 'linear-gradient(135deg, #06b6d4, #6366f1)',
  },
  {
    text: 'Meeting at 3pm everyone 📅',
    align: 'right' as const,
    color: 'rgba(99,102,241,0.25)',
    delay: 0.45,
    avatar: 'JD',
    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  },
]

function ChatIllustration() {
  return (
    <div className="space-y-3">
      {bubbles.map((bubble, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: bubble.align === 'left' ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: bubble.delay + 0.5, duration: 0.5, ease: 'easeOut' }}
          className={`flex items-end gap-2 ${bubble.align === 'right' ? 'flex-row-reverse' : ''}`}
        >
          <div
            className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
            style={{ background: bubble.gradient }}
          >
            {bubble.avatar}
          </div>
          <div
            className="max-w-[80%] px-4 py-2.5 text-xs"
            style={{
              background: bubble.color,
              border: '1px solid rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
              color: 'rgba(255,255,255,0.85)',
              borderRadius: bubble.align === 'left' ? '4px 16px 16px 16px' : '16px 4px 16px 16px',
            }}
          >
            {bubble.text}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
