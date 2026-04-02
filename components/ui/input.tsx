"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"

import { cn } from "@/lib/utils"

// ─── Base Input (backward-compatible) ────────────────────────────────────────

export interface InputProps extends React.ComponentPropsWithoutRef<"input"> {
  /** Optional error message — triggers red border + glow */
  error?: string
}

function Input({ className, type, error, ...props }: InputProps) {
  return (
    <input
      type={type}
      data-slot="input"
      aria-invalid={error ? true : undefined}
      className={cn(
        // Layout
        "h-10 w-full min-w-0 px-3 py-2",
        // Glass surface
        "rounded-xl border border-white/12 bg-white/6 backdrop-blur-sm",
        "text-sm text-white placeholder:text-white/35",
        // Transitions
        "transition-all duration-200 outline-none",
        // Focus — indigo glow ring
        "focus:border-indigo-500/60 focus:bg-white/8",
        "focus:shadow-[0_0_0_3px_rgba(99,102,241,0.2),0_0_20px_rgba(99,102,241,0.1)]",
        // Error state — red border + glow
        error && [
          "border-red-500/50 bg-red-500/5",
          "focus:border-red-500/70 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.2)]",
        ],
        // File input
        "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-xs file:font-medium file:text-white/70",
        // Disabled
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
      {...props}
    />
  )
}

// ─── FloatingInput ────────────────────────────────────────────────────────────

export interface FloatingInputProps
  extends Omit<React.ComponentPropsWithoutRef<"input">, "placeholder"> {
  /** The floating label text */
  label: string
  /** Optional error message */
  error?: string
  /** Optional helper text below the input */
  hint?: string
  /** Show a password visibility toggle (use with type="password") */
  showPasswordToggle?: boolean
  /** Container className */
  containerClassName?: string
}

function FloatingInput({
  label,
  error,
  hint,
  showPasswordToggle = false,
  containerClassName,
  className,
  type,
  id: providedId,
  value,
  defaultValue,
  onChange,
  onFocus,
  onBlur,
  ...props
}: FloatingInputProps) {
  const generatedId = React.useId()
  const id = providedId ?? generatedId

  const [focused, setFocused] = React.useState(false)
  const [internalValue, setInternalValue] = React.useState(defaultValue ?? "")
  const [showPassword, setShowPassword] = React.useState(false)

  // For controlled inputs, rely on the `value` prop; for uncontrolled, track internally
  const isControlled = value !== undefined
  const hasValue = isControlled
    ? String(value).length > 0
    : String(internalValue).length > 0

  const isFloated = focused || hasValue
  const inputType = showPasswordToggle
    ? showPassword
      ? "text"
      : "password"
    : type

  function handleFocus(e: React.FocusEvent<HTMLInputElement>) {
    setFocused(true)
    onFocus?.(e)
  }

  function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
    setFocused(false)
    onBlur?.(e)
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!isControlled) setInternalValue(e.target.value)
    onChange?.(e)
  }

  return (
    <div className={cn("relative w-full", containerClassName)}>
      {/* Input */}
      <input
        id={id}
        type={inputType}
        data-slot="floating-input"
        value={isControlled ? value : internalValue}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={cn(
          // Layout — extra top padding for the floated label
          "peer h-14 w-full min-w-0 px-3 pb-2 pt-5",
          // Glass surface
          "rounded-xl border border-white/12 bg-white/6 backdrop-blur-sm",
          "text-sm text-white",
          // Transitions
          "transition-all duration-200 outline-none",
          // Focus ring
          "focus:border-indigo-500/60 focus:bg-white/8",
          "focus:shadow-[0_0_0_3px_rgba(99,102,241,0.2),0_0_20px_rgba(99,102,241,0.1)]",
          // Error state
          error && [
            "border-red-500/50 bg-red-500/5",
            "focus:border-red-500/70 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.2)]",
          ],
          // Room for password icon
          showPasswordToggle && "pr-11",
          // Disabled
          "disabled:pointer-events-none disabled:opacity-40",
          className
        )}
        {...props}
      />

      {/* Floating label */}
      <motion.label
        htmlFor={id}
        animate={
          isFloated
            ? { y: -10, scale: 0.78, x: 0 }
            : { y: 0, scale: 1, x: 0 }
        }
        transition={{ duration: 0.18, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ originX: 0 }}
        className={cn(
          "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2",
          "text-sm font-normal leading-none",
          "select-none transition-colors duration-200",
          focused
            ? error
              ? "text-red-400"
              : "text-indigo-400"
            : "text-white/40"
        )}
      >
        {label}
      </motion.label>

      {/* Password toggle */}
      {showPasswordToggle && (
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setShowPassword((v) => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 transition-colors hover:text-white/70 focus:outline-none"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? (
            // Eye-off icon
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="size-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
              <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
              <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
              <line x1="2" x2="22" y1="2" y2="22" />
            </svg>
          ) : (
            // Eye icon
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="size-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </button>
      )}

      {/* Error / hint messages */}
      <AnimatePresence mode="wait">
        {error && (
          <motion.p
            key="error"
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="mt-1.5 px-1 text-xs text-red-400"
          >
            {error}
          </motion.p>
        )}
        {!error && hint && (
          <motion.p
            key="hint"
            id={`${id}-hint`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="mt-1.5 px-1 text-xs text-white/40"
          >
            {hint}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export { Input, FloatingInput }
