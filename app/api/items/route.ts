import { NextResponse } from "next/server"
import { getDb } from "@/lib/mongodb"

export async function GET() {
  const db = await getDb()
  const items = await db.collection("items").find({}).sort({ _id: -1 }).toArray()
  return NextResponse.json(items)
}


