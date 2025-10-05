// Simple localStorage-backed auth (mock). Not for production use.
// Passwords stored in plain text here for demo only.

import type { User } from "./types"

export async function getSession(): Promise<{ user: User } | null> {
  const res = await fetch("/api/auth/session", { cache: "no-store" })
  if (!res.ok) return null
  return (await res.json()) as { user: User } | null
}

export async function login(email: string, password: string) {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })
  if (!res.ok) return { ok: false, message: (await res.json()).message || "Login failed" }
  return { ok: true }
}

export async function register({ name, email, password }: { name?: string; email: string; password: string }) {
  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  })
  if (!res.ok) return { ok: false, message: (await res.json()).message || "Registration failed" }
  return { ok: true }
}

export async function logout() {
  await fetch("/api/auth/logout", { method: "POST" })
}

export function ensureAdminSeed() {
  // no-op with DB-backed auth
}
