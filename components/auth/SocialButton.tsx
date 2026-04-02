'use client'

import { motion } from 'framer-motion'
import type { ButtonHTMLAttributes } from 'react'

interface SocialButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode
  label: string
}

export function SocialButton({ icon, label, disabled, ...props }: SocialButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      whileHover={{ background: 'rgba(255,255,255,0.1)' }}
      disabled={disabled}
      className="flex w-full items-center justify-center gap-3 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50"
      style={{
        background: 'rgba(255,255,255,0.05)',
        borderColor: 'rgba(255,255,255,0.12)',
        color: 'rgba(255,255,255,0.8)',
      }}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      <span className="flex h-5 w-5 items-center justify-center">{icon}</span>
      {label}
    </motion.button>
  )
}
