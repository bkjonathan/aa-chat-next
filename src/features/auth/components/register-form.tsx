"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { useRegister } from "../hooks/use-auth"

const schema = z.object({
  email:       z.string().email("Invalid email"),
  username:    z.string().min(3, "At least 3 characters").max(32).regex(/^\w+$/, "Letters, numbers, and underscores only"),
  displayName: z.string().min(2, "At least 2 characters").max(50),
  password:    z.string().min(8, "At least 8 characters"),
})

type RegisterFormValues = z.infer<typeof schema>

export function RegisterForm() {
  const register_ = useRegister()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({ resolver: zodResolver(schema) })

  const fields: Array<{
    name: keyof RegisterFormValues
    placeholder: string
    type?: string
  }> = [
    { name: "email",       placeholder: "Email",        type: "email" },
    { name: "username",    placeholder: "Username" },
    { name: "displayName", placeholder: "Display name" },
    { name: "password",    placeholder: "Password",     type: "password" },
  ]

  return (
    <form
      onSubmit={handleSubmit((data) => register_.mutate(data))}
      className="space-y-4"
    >
      {fields.map(({ name, placeholder, type = "text" }) => (
        <div key={name}>
          <input
            {...register(name)}
            type={type}
            placeholder={placeholder}
            className="w-full rounded-xl glass px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent-500/50"
          />
          {errors[name] && (
            <p className="mt-1 text-xs text-destructive">{errors[name]?.message}</p>
          )}
        </div>
      ))}

      <button
        type="submit"
        disabled={register_.isPending}
        className="w-full rounded-xl bg-accent-500 px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {register_.isPending ? "Creating account…" : "Create account"}
      </button>
    </form>
  )
}
