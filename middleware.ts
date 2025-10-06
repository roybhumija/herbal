import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl
  // Protect only the quiz page; extend with more paths as needed
  const protectedPaths = ["/quiz"]
  const isProtected = protectedPaths.some((p) => pathname.startsWith(p))

  if (!isProtected) return NextResponse.next()

  const hasSession = req.cookies.get("session")?.value
  if (!hasSession) {
    const url = new URL("/login", req.url)
    url.searchParams.set("next", pathname + (search || ""))
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/quiz"],
}
