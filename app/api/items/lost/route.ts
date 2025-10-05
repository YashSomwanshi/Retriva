import { getDb } from "@/lib/mongodb"
import { NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function GET() {
  const db = await getDb()
  const items = await db
    .collection("items")
    .find({ kind: "lost", $or: [{ status: { $exists: false } }, { status: { $ne: "returned" } }] })
    .sort({ _id: -1 })
    .toArray()
  return NextResponse.json(items)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const cookieStore = cookies()
  const sess = cookieStore.get("session")?.value
  if (!sess) return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 })
  let userId: string | null = null
  try {
    userId = JSON.parse(sess).userId
  } catch {}
  if (!userId) return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 })

  const item = { ...body, user_id: userId, kind: "lost", id: crypto.randomUUID() }
  const db = await getDb()
  await db.collection("items").insertOne(item)
  // trigger match job
  await fetch(new URL("/api/items/match", req.nextUrl).toString(), { method: "POST" })
  return NextResponse.json(item, { status: 201 })
}


