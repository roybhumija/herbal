import { plants } from "@/data/plants"

export default function RecommendationsPage({ searchParams }: { searchParams: { plants?: string } }) {
  const picks = (searchParams.plants || "").split(",").filter(Boolean)
  const recommended = plants.filter((p) => picks.includes(p.slug))

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Recommended Plants</h1>
      {recommended.length === 0 ? (
        <p className="text-muted-foreground">No results. Please take the quiz to receive recommendations.</p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {recommended.map((p) => (
            <li key={p.id} className="rounded-md border p-4">
              <h3 className="font-medium">{p.common_name}</h3>
              <p className="text-sm text-muted-foreground">{p.scientific_name}</p>
              <a href={`/plants/${p.slug}`} className="mt-2 inline-block text-sm underline">
                View details
              </a>
            </li>
          ))}
        </ul>
      )}

      <p className="text-xs text-muted-foreground">
        Educational content only. Not medical advice. Consult qualified practitioners.
      </p>
    </div>
  )
}
