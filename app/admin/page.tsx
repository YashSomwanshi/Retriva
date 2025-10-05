"use client"

import { useSession } from "@/hooks/use-session"

export default function AdminPage() {
  const { session } = useSession()
  const isAdmin = session?.user.role === "admin"

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Admin</h1>
      {isAdmin ? (
        <p className="text-muted-foreground">
          Admin controls coming soon (approve/reject reports, manage items, view analytics).
        </p>
      ) : (
        <p className="text-destructive">You do not have permission to view this page.</p>
      )}
    </div>
  )
}
