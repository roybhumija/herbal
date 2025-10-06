"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

type Answer = "stress" | "respiratory" | "skin"

export default function HerbalQuizPage() {
  const router = useRouter()
  const [answers, setAnswers] = useState<Answer[]>([])

  function toggle(a: Answer) {
    setAnswers((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]))
  }

  function submit() {
    const picks = new Set<string>()
    if (answers.includes("respiratory")) picks.add("tulsi")
    if (answers.includes("skin")) picks.add("neem")
    if (answers.includes("stress")) picks.add("ashwagandha")

    const plants = Array.from(picks).join(",")
    router.push(`/recommendations?plants=${encodeURIComponent(plants)}`)
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Herbal Quiz</h1>
      <p className="text-muted-foreground">Select any concerns that apply to you.</p>

      <div className="grid gap-3 md:grid-cols-3">
        <button
          onClick={() => toggle("respiratory")}
          className={`rounded-md border px-4 py-3 text-left ${answers.includes("respiratory") ? "bg-muted" : ""}`}
        >
          Respiratory support
        </button>
        <button
          onClick={() => toggle("stress")}
          className={`rounded-md border px-4 py-3 text-left ${answers.includes("stress") ? "bg-muted" : ""}`}
        >
          Stress and sleep
        </button>
        <button
          onClick={() => toggle("skin")}
          className={`rounded-md border px-4 py-3 text-left ${answers.includes("skin") ? "bg-muted" : ""}`}
        >
          Skin and oral health
        </button>
      </div>

      <div className="flex gap-3">
        <button onClick={submit} className="rounded-md bg-primary px-4 py-2 text-primary-foreground">
          Get Recommendations
        </button>
        <a href="/" className="rounded-md border px-4 py-2">
          Cancel
        </a>
      </div>
    </div>
  )
}
