"use client"

import { useSession } from "@/hooks/use-session"
import { useNotifications } from "@/hooks/use-notifications"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function NotificationsPage() {
  const { session } = useSession()
  const { notifications } = useNotifications(session?.user.id)

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Notifications</h1>
      {notifications.length === 0 ? (
        <p className="text-muted-foreground">No notifications yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {notifications.map((n) => (
            <Card key={n.id}>
              <CardHeader>
                <CardTitle>{n.title}</CardTitle>
                <CardDescription>{new Date(n.created_at).toLocaleString()}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{n.message}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
