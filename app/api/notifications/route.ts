import { NextResponse } from "next/server"
import { getDb } from "@/lib/mongodb"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const userId = searchParams.get("user_id") || undefined
  const db = await getDb()
  const query = userId ? { user_id: userId } : {}
  const items = await db.collection("notifications").find(query).sort({ created_at: -1 }).toArray()
  return NextResponse.json(items)
}


