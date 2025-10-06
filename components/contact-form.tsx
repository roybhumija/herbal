"use client"

import type React from "react"

import { useState } from "react"

export default function ContactForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSending(true)
    setStatus(null)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      })
      if (!res.ok) throw new Error("Failed to send message")
      setName("")
      setEmail("")
      setMessage("")
      setStatus("Thanks! We received your message and will get back to you soon.")
    } catch (err) {
      setStatus("Something went wrong. Please try again.")
    } finally {
      setSending(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <label className="text-sm font-medium">Name</label>
          <input
            className="mt-1 w-full rounded-md border bg-background px-3 py-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium">Email</label>
          <input
            type="email"
            className="mt-1 w-full rounded-md border bg-background px-3 py-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium">Message</label>
        <textarea
          className="mt-1 w-full rounded-md border bg-background p-2"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your doubts, questions, or advice..."
          required
        />
      </div>
      <button
        type="submit"
        disabled={sending}
        className="rounded-md bg-primary px-4 py-2 text-primary-foreground transition-colors hover:brightness-110 disabled:opacity-60"
      >
        {sending ? "Sending..." : "Send message"}
      </button>
      {status && <p className="text-sm text-muted-foreground">{status}</p>}
    </form>
  )
}
