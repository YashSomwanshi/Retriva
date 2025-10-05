import { NextResponse } from "next/server"
import { getDb } from "@/lib/mongodb"

export async function POST(req: Request) {
  const { id, user_id } = await req.json()
  if (!id || !user_id) return NextResponse.json({ ok: false, message: "id and user_id required" }, { status: 400 })
  const db = await getDb()
  const items = db.collection("items")
  const item = await items.findOne({ id })
  if (!item) return NextResponse.json({ ok: false, message: "Item not found" }, { status: 404 })
  if (item.user_id !== user_id) return NextResponse.json({ ok: false, message: "Forbidden" }, { status: 403 })
  await items.updateOne({ id }, { $set: { status: "returned" } })
  return NextResponse.json({ ok: true })
}


