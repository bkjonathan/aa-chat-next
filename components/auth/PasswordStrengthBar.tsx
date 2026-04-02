'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'

interface PasswordStrengthBarProps {
  password: string
}

interface StrengthResult {
  score: number
  label: string
  color: string
  checks: {
    label: string
    passed: boolean
  }[]
}

function analyzePassword(password: string): StrengthResult {
  const checks = [
    { label: 'At least 8 characters', passed: password.length >= 8 },
    { label: 'Uppercase letter', passed: /[A-Z]/.test(password) },
    { label: 'Number', passed: /\d/.test(password) },
    {
      label: 'Special character',
      passed: /[@$!%*?&^#()_+\-=[\]{}]/.test(password),
    },
  ]

  const score = checks.filter((c) => c.passed).length

  const levels = [
    { label: 'Very weak', color: '#ef4444' },
    { label: 'Weak', color: '#f97316' },
    { label: 'Fair', color: '#eab308' },
    { label: 'Strong', color: '#22c55e' },
    { label: 'Very strong', color: '#10b981' },
  ]

  return {
    score,
    label: password.length === 0 ? '' : (levels[score]?.label ?? ''),
    color: password.length === 0 ? 'transparent' : (levels[score]?.color ?? '#ef4444'),
    checks,
  }
}

export function PasswordStrengthBar({ password }: PasswordStrengthBarProps) {
  const strength = useMemo(() => analyzePassword(password), [password])

  if (!password) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="mt-2 space-y-2"
    >
      {/* Bar segments */}
      <div className="flex gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-1 flex-1 overflow-hidden rounded-full"
            style={{ background: 'rgba(255,255,255,0.08)' }}
          >
            <motion.div
              className="h-full rounded-full"
              initial={{ scaleX: 0 }}
              animate={{
                scaleX: i < strength.score ? 1 : 0,
                backgroundColor: strength.color,
              }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
              style={{ originX: 0 }}
            />
          </div>
        ))}
      </div>

      {/* Label + checks */}
      <div className="flex items-center justify-between">
        <span
          className="text-xs font-medium transition-colors duration-300"
          style={{ color: strength.color }}
        >
          {strength.label}
        </span>
        <div className="flex gap-2">
          {strength.checks.map((check, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.8, opacity: 0.4 }}
              animate={{
                scale: check.passed ? 1 : 0.8,
                opacity: check.passed ? 1 : 0.35,
              }}
              title={check.label}
              className="h-1.5 w-1.5 rounded-full"
              style={{
                background: check.passed ? strength.color : 'rgba(255,255,255,0.2)',
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}
