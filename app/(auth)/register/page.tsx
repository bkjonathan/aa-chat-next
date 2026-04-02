'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { AuthCard } from '@/components/auth/AuthCard'
import { PasswordStrengthBar } from '@/components/auth/PasswordStrengthBar'
import { useAuth } from '@/src/hooks/useAuth'

const registerSchema = z
  .object({
    displayName: z
      .string()
      .min(2, 'Display name must be at least 2 characters')
      .max(100, 'Display name is too long'),
    username: z
      .string()
      .min(3, 'Username must be at least 3 characters')
      .max(50, 'Username is too long')
      .regex(/^[a-zA-Z0-9_]+$/, 'Only letters, numbers, and underscores allowed'),
    email: z.string().min(1, 'Email is required').email('Please enter a valid email'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Must contain an uppercase letter')
      .regex(/\d/, 'Must contain a number')
      .regex(/[@$!%*?&^#()_+\-=[\]{}]/, 'Must contain a special character'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  })

type RegisterFormData = z.infer<typeof registerSchema>

const glassInput =
  'w-full rounded-xl border bg-transparent px-4 py-3 text-sm text-white/90 outline-none transition-all placeholder:text-white/25 focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20'
const glassInputStyle = {
  background: 'rgba(255,255,255,0.06)',
  borderColor: 'rgba(255,255,255,0.12)',
}

function FieldError({ message }: { message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="text-xs text-red-400"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  )
}

export default function RegisterPage() {
  const { register: registerUser, isLoading, error, clearError } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const watchedPassword = watch('password', '')

  const onSubmit = async (data: RegisterFormData) => {
    clearError()
    try {
      await registerUser({
        username: data.username,
        email: data.email,
        password: data.password,
        displayName: data.displayName,
      })
    } catch {
      // error handled in store
    }
  }

  return (
    <AuthCard className="max-w-md">
      {/* Header */}
      <div className="mb-6">
        <div className="mb-1 flex items-center gap-2 lg:hidden">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-xl text-sm font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
          >
            C
          </div>
        </div>
        <h1 className="text-2xl font-semibold text-white">Create your account</h1>
        <p className="mt-1 text-sm text-white/45">Join ChatApp — it&apos;s free forever</p>
      </div>

      {/* Server error */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            className="mb-4 overflow-hidden rounded-xl px-4 py-3 text-sm"
            style={{
              background: 'rgba(239,68,68,0.12)',
              border: '1px solid rgba(239,68,68,0.3)',
              color: '#fca5a5',
            }}
          >
            {Array.isArray(error) ? error.join(', ') : error}
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Display name */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-white/60">Display name</label>
          <input
            {...register('displayName')}
            type="text"
            placeholder="John Doe"
            autoComplete="name"
            className={`${glassInput} ${errors.displayName ? 'border-red-500/60 ring-2 ring-red-500/20' : ''}`}
            style={glassInputStyle}
          />
          <FieldError message={errors.displayName?.message} />
        </div>

        {/* Username */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-white/60">Username</label>
          <div className="relative">
            <span
              className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium"
              style={{ color: 'rgba(255,255,255,0.3)' }}
            >
              @
            </span>
            <input
              {...register('username')}
              type="text"
              placeholder="johndoe"
              autoComplete="username"
              className={`${glassInput} pl-8 ${errors.username ? 'border-red-500/60 ring-2 ring-red-500/20' : ''}`}
              style={glassInputStyle}
            />
          </div>
          <FieldError message={errors.username?.message} />
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-white/60">Email</label>
          <input
            {...register('email')}
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            className={`${glassInput} ${errors.email ? 'border-red-500/60 ring-2 ring-red-500/20' : ''}`}
            style={glassInputStyle}
          />
          <FieldError message={errors.email?.message} />
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-white/60">Password</label>
          <div className="relative">
            <input
              {...register('password')}
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              autoComplete="new-password"
              className={`${glassInput} pr-11 ${errors.password ? 'border-red-500/60 ring-2 ring-red-500/20' : ''}`}
              style={glassInputStyle}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 transition-colors hover:text-white/60"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <PasswordStrengthBar password={watchedPassword} />
          <FieldError message={errors.password?.message} />
        </div>

        {/* Confirm password */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-white/60">Confirm password</label>
          <div className="relative">
            <input
              {...register('confirmPassword')}
              type={showConfirm ? 'text' : 'password'}
              placeholder="••••••••"
              autoComplete="new-password"
              className={`${glassInput} pr-11 ${errors.confirmPassword ? 'border-red-500/60 ring-2 ring-red-500/20' : ''}`}
              style={glassInputStyle}
            />
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 transition-colors hover:text-white/60"
            >
              {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <FieldError message={errors.confirmPassword?.message} />
        </div>

        {/* Terms */}
        <p className="text-xs text-white/30">
          By creating an account you agree to our{' '}
          <Link href="/terms" className="text-indigo-400 hover:text-indigo-300">
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link href="/privacy" className="text-indigo-400 hover:text-indigo-300">
            Privacy Policy
          </Link>
          .
        </p>

        {/* Submit */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={isLoading}
          className="relative mt-2 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
          style={{
            background: isLoading
              ? 'rgba(99,102,241,0.5)'
              : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            boxShadow: isLoading ? 'none' : '0 0 24px rgba(99,102,241,0.4)',
          }}
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Creating account...
            </>
          ) : (
            'Create account'
          )}
        </motion.button>
      </form>

      {/* Login link */}
      <p className="mt-6 text-center text-sm text-white/40">
        Already have an account?{' '}
        <Link
          href="/login"
          className="font-medium text-indigo-400 transition-colors hover:text-indigo-300"
        >
          Sign in
        </Link>
      </p>
    </AuthCard>
  )
}
