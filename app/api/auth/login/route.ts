import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { getMongoClient } from "@/lib/mongo"
import { signSession } from "@/lib/auth"

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const { email, password } = body || {}

  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 })
  }

  const client = await getMongoClient()
  if (!client) return NextResponse.json({ error: "Database not configured." }, { status: 500 })

  const db = client.db()
  const users = db.collection("users")
  const user = await users.findOne<{ _id: any; email: string; password: string; name?: string }>({ email })
  if (!user) return NextResponse.json({ error: "Invalid credentials." }, { status: 401 })

  const ok = await bcrypt.compare(password, user.password)
  if (!ok) return NextResponse.json({ error: "Invalid credentials." }, { status: 401 })

  const token = await signSession({ sub: user._id.toString(), email: user.email, name: user.name || "" })

  const res = NextResponse.json({ ok: true })
  res.cookies.set({
    name: "session",
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  })
  return res
}
