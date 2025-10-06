"use client"

import dynamic from "next/dynamic"
import { useMemo } from "react"
import { plants } from "@/data/plants"

const GardenCanvas = dynamic(() => import("@/components/garden/garden-canvas"), { ssr: false })

export default function GardenPage() {
  // Lightweight mobile fallback: list
  const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches
  const list = useMemo(
    () =>
      plants.map((p) => (
        <li key={p.id} className="rounded-md border p-3">
          <a href={`/plants/${p.slug}`} className="font-medium hover:underline">
            {p.common_name}
          </a>
          <p className="text-sm text-muted-foreground">{p.scientific_name}</p>
        </li>
      )),
    [],
  )

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-xl border">
        <img
          src={"/images/garden-3d.jpg"}
          alt="A path through an herbal garden"
          className="h-48 w-full object-cover md:h-56"
        />
      </div>

      <h1 className="text-2xl font-semibold">Explore the 3D Herbal Garden</h1>
      <p className="text-muted-foreground">
        Tap markers to open plant details. On mobile, use the list view for accessibility.
      </p>

      {isMobile ? (
        <ul className="grid gap-3">{list}</ul>
      ) : (
        <div className="h-[70vh] w-full overflow-hidden rounded-xl border">
          <GardenCanvas />
        </div>
      )}
    </div>
  )
}
