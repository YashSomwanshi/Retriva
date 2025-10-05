import { NextResponse } from "next/server"
import { getDb } from "@/lib/mongodb"
import bcrypt from "bcryptjs"

export async function POST(req: Request) {
  const { email, password } = await req.json()
  if (!email || !password) {
    return NextResponse.json({ ok: false, message: "Email and password required" }, { status: 400 })
  }
  const db = await getDb()
  const user = await db.collection("users").findOne({ email: { $regex: new RegExp(`^${email}$`, "i") } })
  if (!user) return NextResponse.json({ ok: false, message: "Invalid email or password" }, { status: 401 })
  const ok = await bcrypt.compare(password, user.password_hash)
  if (!ok) return NextResponse.json({ ok: false, message: "Invalid email or password" }, { status: 401 })
  const res = NextResponse.json({ ok: true })
  res.cookies.set("session", JSON.stringify({ userId: user.id }), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  })
  return res
}


