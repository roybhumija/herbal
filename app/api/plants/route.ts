import { plants } from "@/data/plants"
import { getMongoClient } from "@/lib/mongo"

export async function GET() {
  try {
    // Optional Mongo usage if available
    const clientPromise = getMongoClient()
    if (clientPromise) {
      const client = await clientPromise
      const docs = await client.db().collection("plants").find({}).toArray()
      if (docs.length > 0) {
        return new Response(JSON.stringify(docs), { headers: { "Content-Type": "application/json" } })
      }
    }
    // Fallback to static dataset
    return new Response(JSON.stringify(plants), { headers: { "Content-Type": "application/json" } })
  } catch (e) {
    return new Response(JSON.stringify({ error: "Failed to load plants" }), { status: 500 })
  }
}
