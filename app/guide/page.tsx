"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

export default function GuidePage() {
  const router = useRouter()
  const [dosha, setDosha] = useState<"vata" | "pitta" | "kapha" | null>(null)

  function submit() {
    const map = new Map<NonNullable<typeof dosha>, string[]>([
      ["vata", ["ashwagandha"]],
      ["pitta", ["neem"]],
      ["kapha", ["tulsi"]],
    ])
    const list = dosha ? map.get(dosha)! : []
    router.push(`/recommendations?plants=${encodeURIComponent(list.join(","))}`)
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Personalised Ayurvedic Guide</h1>
      <p className="text-muted-foreground">
        Choose the predominant dosha tendencies you want to balance. This is a simplified learning tool.
      </p>

      <div className="grid gap-3 md:grid-cols-3">
        <button
          onClick={() => setDosha("vata")}
          className={`rounded-md border px-4 py-3 text-left ${dosha === "vata" ? "bg-muted" : ""}`}
        >
          Vata (irregularity, dryness, restlessness)
        </button>
        <button
          onClick={() => setDosha("pitta")}
          className={`rounded-md border px-4 py-3 text-left ${dosha === "pitta" ? "bg-muted" : ""}`}
        >
          Pitta (heat, irritability, redness)
        </button>
        <button
          onClick={() => setDosha("kapha")}
          className={`rounded-md border px-4 py-3 text-left ${dosha === "kapha" ? "bg-muted" : ""}`}
        >
          Kapha (heaviness, congestion, lethargy)
        </button>
      </div>

      <div className="flex gap-3">
        <button
          disabled={!dosha}
          onClick={submit}
          className="rounded-md bg-primary px-4 py-2 text-primary-foreground disabled:opacity-50"
        >
          Get Recommendation
        </button>
        <a href="/" className="rounded-md border px-4 py-2">
          Cancel
        </a>
      </div>

      <p className="text-xs text-muted-foreground">
        Educational content only. Not medical advice. Consult qualified practitioners.
      </p>
    </div>
  )
}
