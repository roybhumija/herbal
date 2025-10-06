"use client"

import type React from "react"

import useSWR from "swr"
import { useState } from "react"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function FeedbackForm() {
  const { data, mutate, isLoading } = useSWR<{ items: { rating: number; review: string; createdAt: string }[] }>(
    "/api/feedback",
    fetcher,
  )
  const [rating, setRating] = useState<number>(7)
  const [review, setReview] = useState<string>("")
  const [submitting, setSubmitting] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setMsg(null)
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating, review }),
      })
      if (!res.ok) throw new Error("Failed to submit feedback")
      setReview("")
      await mutate()
      setMsg("Thanks for your feedback!")
    } catch (err) {
      setMsg("Something went wrong. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-4">
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="text-sm font-medium">Rating: {rating}/10</label>
          <input
            type="range"
            min={0}
            max={10}
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Review</label>
          <textarea
            className="mt-1 w-full rounded-md border bg-background p-2"
            rows={3}
            placeholder="Share what you liked or what we can improve..."
            value={review}
            onChange={(e) => setReview(e.target.value)}
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-md bg-accent px-4 py-2 text-accent-foreground transition-colors hover:brightness-110 disabled:opacity-60"
        >
          {submitting ? "Submitting..." : "Submit feedback"}
        </button>
        {msg && <p className="text-sm text-muted-foreground">{msg}</p>}
      </form>

      <div className="mt-4">
        <h3 className="mb-2 font-medium">Recent feedback</h3>
        <ul className="grid gap-2">
          {(isLoading ? [] : data?.items || []).map((i, idx) => (
            <li key={idx} className="rounded-md border p-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Rating: {i.rating}/10</span>
                <span className="text-muted-foreground">{new Date(i.createdAt).toLocaleDateString()}</span>
              </div>
              {i.review && <p className="mt-1 text-sm text-pretty">{i.review}</p>}
            </li>
          ))}
          {!isLoading && (!data?.items || data.items.length === 0) && (
            <li className="text-sm text-muted-foreground">No feedback yet. Be the first!</li>
          )}
        </ul>
      </div>
    </div>
  )
}
