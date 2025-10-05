import { NextResponse } from "next/server"
import { getDb } from "@/lib/mongodb"

function isPotentialMatch(a: any, b: any) {
  if (a.category !== b.category) return false
  const norm = (s?: string) => (s || "").toLowerCase()
  const nameClose = norm(a.item_name).includes(norm(b.item_name)) || norm(b.item_name).includes(norm(a.item_name))
  const locationClose = norm(a.location).includes(norm(b.location)) || norm(b.location).includes(norm(a.location))
  const dateClose = !a.date || !b.date || a.date === b.date
  return (nameClose || locationClose) && dateClose
}

export async function POST() {
  const db = await getDb()
  const items = await db
    .collection("items")
    .find({ $or: [{ status: { $exists: false } }, { status: { $ne: "returned" } }] })
    .toArray()
  const lost = items.filter((i) => i.kind === "lost")
  const found = items.filter((i) => i.kind === "found")
  const notifications = db.collection("notifications")

  const seen = new Set<string>()
  const now = Date.now()
  for (const l of lost) {
    for (const f of found) {
      const key = `${l.id}:${f.id}`
      if (seen.has(key)) continue
      if (isPotentialMatch(l, f)) {
        seen.add(key)
        await notifications.insertMany([
          {
            id: crypto.randomUUID(),
            user_id: l.user_id,
            title: "Potential match found",
            message: `Your lost "${l.item_name}" may match a found "${f.item_name}" in ${f.location || "campus"}.`,
            created_at: now,
          },
          {
            id: crypto.randomUUID(),
            user_id: f.user_id,
            title: "Potential match found",
            message: `Your found "${f.item_name}" may match a lost "${l.item_name}" in ${l.location || "campus"}.`,
            created_at: now,
          },
        ])
      }
    }
  }
  return NextResponse.json({ ok: true })
}


