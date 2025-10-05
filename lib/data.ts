// Local data persistence for items + simple matching and notifications
import type { Item, Notification } from "./types"

export async function getLostItems(): Promise<Item[]> {
  const res = await fetch("/api/items/lost", { cache: "no-store" })
  if (!res.ok) return []
  return (await res.json()) as Item[]
}
export async function getFoundItems(): Promise<Item[]> {
  const res = await fetch("/api/items/found", { cache: "no-store" })
  if (!res.ok) return []
  return (await res.json()) as Item[]
}

export async function addLostItem(input: Omit<Item, "id" | "kind">) {
  const res = await fetch("/api/items/lost", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input) })
  if (!res.ok) throw new Error("Failed to add lost item")
  return (await res.json()) as Item
}
export async function addFoundItem(input: Omit<Item, "id" | "kind">) {
  const res = await fetch("/api/items/found", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input) })
  if (!res.ok) throw new Error("Failed to add found item")
  return (await res.json()) as Item
}

export async function getNotifications(userId?: string): Promise<Notification[]> {
  const q = userId ? `?user_id=${encodeURIComponent(userId)}` : ""
  const res = await fetch(`/api/notifications${q}`, { cache: "no-store" })
  if (!res.ok) return []
  return (await res.json()) as Notification[]
}

export async function computeAndNotifyMatches() {
  await fetch("/api/items/match", { method: "POST" })
}

export async function markItemReturned(id: string, userId: string) {
  const res = await fetch("/api/items/return", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, user_id: userId }),
  })
  if (!res.ok) throw new Error("Failed to mark as returned")
}
