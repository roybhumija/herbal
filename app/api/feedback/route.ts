import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { MongoClient } from "mongodb"

const mem: Array<{ rating: number; review: string; createdAt: string }> = []
let client: MongoClient | null = null

async function getDb() {
  const uri = process.env.MONGODB_URI
  if (!uri) return null
  if (!client) {
    client = new MongoClient(uri)
    await client.connect()
  }
  return client.db("herbal-garden")
}

export async function GET() {
  const db = await getDb()
  if (db) {
    const items = await db.collection("feedback").find({}).sort({ createdAt: -1 }).limit(6).toArray()
    return NextResponse.json({ items })
  }
  return NextResponse.json({ items: mem.slice(-6).reverse() })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const rating = Math.max(0, Math.min(10, Number(body?.rating ?? 0)))
  const review = String(body?.review ?? "").slice(0, 1000)
  const item = { rating, review, createdAt: new Date().toISOString() }
  const db = await getDb()
  if (db) {
    await db.collection("feedback").insertOne(item)
  } else {
    mem.push(item)
  }
  return NextResponse.json({ ok: true, item })
}
