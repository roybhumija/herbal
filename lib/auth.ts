import { SignJWT, jwtVerify, type JWTPayload } from "jose"

const secret = new TextEncoder().encode(process.env.AUTH_SECRET || "dev-secret-change-in-prod")

export async function signSession(payload: JWTPayload) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret)
}

export async function verifySession(token: string) {
  const { payload } = await jwtVerify(token, secret)
  return payload
}
