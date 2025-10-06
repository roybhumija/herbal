import { notFound } from "next/navigation"
import { plants } from "@/data/plants"

export async function generateStaticParams() {
  return plants.map((p) => ({ slug: p.slug }))
}

export default function PlantDetailsPage({ params }: { params: { slug: string } }) {
  const plant = plants.find((p) => p.slug === params.slug)
  if (!plant) return notFound()

  return (
    <article className="space-y-6">
      <header>
        <h1 className="text-balance text-2xl font-semibold">{plant.common_name}</h1>
        <p className="text-muted-foreground">{plant.scientific_name}</p>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3 rounded-md border p-4">
          <h2 className="font-medium">Cultural Story</h2>
          <p className="text-pretty text-sm">{plant.cultural_story}</p>
        </div>
        <div className="space-y-3 rounded-md border p-4">
          <h2 className="font-medium">Health Benefits</h2>
          <ul className="list-inside list-disc text-sm">
            {plant.health_benefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="space-y-3 rounded-md border p-4">
        <h2 className="font-medium">Preparations</h2>
        <ul className="list-inside list-disc text-sm">
          {plant.preparations.map((prep) => (
            <li key={prep}>{prep}</li>
          ))}
        </ul>
      </section>

      <section className="text-xs text-muted-foreground">
        Educational content only. Not medical advice. Consult qualified practitioners.
      </section>
    </article>
  )
}
