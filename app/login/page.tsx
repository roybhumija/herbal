"use client"

import type React from "react"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const search = useSearchParams()
  const next = search.get("next") || "/"

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const url = mode === "login" ? "/api/auth/login" : "/api/auth/register"
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Something went wrong")
      if (mode === "register") {
        // auto-login after register
        const lr = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        })
        if (!lr.ok) throw new Error("Registered. Please login.")
      }
      router.push(next)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto grid max-w-5xl grid-cols-1 overflow-hidden rounded-xl border md:grid-cols-2">
      <div className="relative hidden md:block">
        <img
          src={"/images/plant-mix.jpg"}
          alt="Herbal leaves and mortar pestle"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="px-6 py-10 md:px-10">
        <h1 className="mb-2 text-balance text-2xl font-semibold">{mode === "login" ? "Login" : "Create account"}</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          {mode === "login"
            ? "Sign in to take the Herbal Quiz and save your progress."
            : "Create an account to access the quiz and personalized recommendations."}
        </p>

        <form onSubmit={onSubmit} className="space-y-4">
          {mode === "register" && (
            <div className="space-y-1">
              <label className="text-sm font-medium">Name</label>
              <input
                className="w-full rounded-md border bg-background px-3 py-2"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
              />
            </div>
          )}
          <div className="space-y-1">
            <label className="text-sm font-medium">Email</label>
            <input
              type="email"
              className="w-full rounded-md border bg-background px-3 py-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Password</label>
            <input
              type="password"
              className="w-full rounded-md border bg-background px-3 py-2"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={6}
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-primary px-4 py-2 text-primary-foreground transition hover:brightness-110 disabled:opacity-60"
          >
            {loading
              ? mode === "login"
                ? "Signing in..."
                : "Creating account..."
              : mode === "login"
                ? "Sign in"
                : "Create account"}
          </button>
        </form>

        <div className="mt-4 text-center text-sm">
          {mode === "login" ? (
            <button className="underline" onClick={() => setMode("register")}>
              Need an account? Register
            </button>
          ) : (
            <button className="underline" onClick={() => setMode("login")}>
              Already have an account? Login
            </button>
          )}
        </div>
      </div>
    </main>
  )
}
