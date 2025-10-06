"use client"

import type React from "react"

import { useState } from "react"

type Msg = { role: "user" | "assistant"; content: string }

export default function ChatPage() {
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState("")

  async function ask(e: React.FormEvent) {
    e.preventDefault()
    if (!input.trim()) return
    const q = input.trim()
    setMessages((m) => [...m, { role: "user", content: q }])
    setInput("")
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: q }),
    })
    const data = await res.json()
    setMessages((m) => [...m, { role: "assistant", content: data.answer }])
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-2xl font-semibold">AI Herbal Assistant</h1>
      <div className="rounded-md border p-3 text-xs text-muted-foreground">
        The chatbot provides educational information only and does not offer medical advice. Always consult a qualified
        practitioner.
      </div>
      <div className="flex flex-col gap-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`rounded-md border p-3 ${m.role === "assistant" ? "bg-muted" : ""}`}
            aria-live="polite"
          >
            <strong className="mr-2">{m.role === "assistant" ? "Assistant:" : "You:"}</strong>
            <span>{m.content}</span>
          </div>
        ))}
      </div>
      <form onSubmit={ask} className="flex items-center gap-2">
        <input
          className="flex-1 rounded-md border px-3 py-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about a plant’s benefits or cultivation..."
        />
        <button className="rounded-md bg-primary px-4 py-2 text-primary-foreground">Send</button>
      </form>
    </div>
  )
}
