import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { verifySession } from "@/lib/auth"

export async function GET() {
  const token = cookies().get("session")?.value
  if (!token) return NextResponse.json({ authenticated: false }, { status: 200 })
  try {
    const payload = await verifySession(token)
    return NextResponse.json({ authenticated: true, user: payload })
  } catch {
    return NextResponse.json({ authenticated: false }, { status: 200 })
  }
}
