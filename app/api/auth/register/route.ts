import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { getMongoClient } from "@/lib/mongo"

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const { email, password, name } = body || {}

  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 })
  }

  const client = await getMongoClient()
  if (!client) return NextResponse.json({ error: "Database not configured." }, { status: 500 })

  const db = client.db()
  const users = db.collection("users")

  await users.createIndex({ email: 1 }, { unique: true }).catch(() => {})

  const existing = await users.findOne({ email })
  if (existing) return NextResponse.json({ error: "Email already registered." }, { status: 409 })

  const hash = await bcrypt.hash(password, 10)
  const doc = { email, password: hash, name: name || email.split("@")[0], createdAt: new Date() }
  const { insertedId } = await users.insertOne(doc)

  return NextResponse.json({ ok: true, userId: insertedId.toString() })
}
