import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { MongoClient } from "mongodb"

const mem: Array<{ name: string; email: string; message: string; createdAt: string }> = []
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

export async function POST(req: NextRequest) {
  const body = await req.json()
  const name = String(body?.name ?? "").slice(0, 120)
  const email = String(body?.email ?? "").slice(0, 160)
  const message = String(body?.message ?? "").slice(0, 4000)
  const item = { name, email, message, createdAt: new Date().toISOString() }
  const db = await getDb()
  if (db) {
    await db.collection("contacts").insertOne(item)
  } else {
    mem.push(item)
  }
  return NextResponse.json({ ok: true })
}
