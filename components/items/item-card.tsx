"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Item } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { useSession } from "@/hooks/use-session"
import { markItemReturned } from "@/lib/data"

export default function ItemCard({ item }: { item: Item }) {
  const { session } = useSession()
  const isOwner = session?.user.id === item.user_id
  const canReturn = isOwner && item.status !== "returned"
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <CardTitle className="text-base">{item.item_name}</CardTitle>
          <CardDescription>{item.kind === "lost" ? "Lost item" : "Found item"}</CardDescription>
        </div>
        <Badge variant="secondary">{item.category}</Badge>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p>
          <span className="font-medium">Location:</span> {item.location || "—"}
        </p>
        <p>
          <span className="font-medium">Date:</span> {item.date || "—"}
        </p>
        {item.description && <p className="text-muted-foreground">{item.description}</p>}
        {item.status && (
          <p>
            <span className="font-medium">Status:</span> {item.status}
          </p>
        )}
        {canReturn && (
          <div className="pt-2">
            <Button
              size="sm"
              onClick={async () => {
                await markItemReturned(item.id, session!.user.id)
                window.location.reload()
              }}
            >
              Mark as returned
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
