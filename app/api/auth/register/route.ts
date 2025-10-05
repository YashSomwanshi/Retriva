import { NextResponse } from "next/server"
import { getDb } from "@/lib/mongodb"
import { randomUUID } from "crypto"
import bcrypt from "bcryptjs"

export async function POST(req: Request) {
  const body = await req.json()
  const { name, email, password } = body || {}
  if (!email || !password) {
    return NextResponse.json({ ok: false, message: "Email and password required" }, { status: 400 })
  }
  const db = await getDb()
  const users = db.collection("users")
  const existing = await users.findOne({ email: { $regex: new RegExp(`^${email}$`, "i") } })
  if (existing) {
    return NextResponse.json({ ok: false, message: "Email already registered" }, { status: 409 })
  }
  const password_hash = await bcrypt.hash(password, 10)
  const user = {
    id: randomUUID(),
    name: name || undefined,
    email,
    password_hash,
    role: "user" as const,
  }
  await users.insertOne(user)

  // set a simple http-only cookie session
  const res = NextResponse.json({ ok: true })
  res.cookies.set("session", JSON.stringify({ userId: user.id }), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  })
  return res
}


