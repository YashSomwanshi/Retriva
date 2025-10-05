import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { getDb } from "@/lib/mongodb"

export async function GET() {
  const store = cookies()
  const sess = store.get("session")?.value
  if (!sess) return NextResponse.json(null)
  try {
    const parsed = JSON.parse(sess) as { userId: string }
    if (!parsed?.userId) return NextResponse.json(null)
    const db = await getDb()
    const user = await db.collection("users").findOne({ id: parsed.userId }, { projection: { password_hash: 0 } })
    if (!user) return NextResponse.json(null)
    return NextResponse.json({ user })
  } catch {
    return NextResponse.json(null)
  }
}


