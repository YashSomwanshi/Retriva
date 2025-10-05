"use client"

import { useMemo, useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useSession } from "@/hooks/use-session"
import { useItems } from "@/hooks/use-items"
import ItemCard from "@/components/items/item-card"
import SearchFilter from "@/components/search-filter"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Empty } from "@/components/empty-state"
import type { Item } from "@/lib/types"

export default function DashboardPage() {
  const { session } = useSession()
  const { lostItems, foundItems, isLoading } = useItems()
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<string | undefined>(undefined)
  const [location, setLocation] = useState("")
  const [type, setType] = useState<"all" | "lost" | "found">("all")

  const filtered = useMemo(() => {
    const normalize = (v: string) => v.toLowerCase().trim()
    const q = normalize(query)
    const loc = normalize(location)

    const byQuery = (i: Item) => !q || normalize(i.item_name).includes(q) || normalize(i.description || "").includes(q)
    const byCategory = (i: Item) => !category || i.category === category
    const byLocation = (i: Item) => !loc || normalize(i.location || "").includes(loc)

    const combined = [
      ...(type === "all" || type === "lost" ? lostItems : []),
      ...(type === "all" || type === "found" ? foundItems : []),
    ]
    return combined.filter((i) => byQuery(i) && byCategory(i) && byLocation(i))
  }, [lostItems, foundItems, query, category, location, type])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div className="flex gap-2">
          <Button asChild variant="secondary">
            <Link href="/report/lost">Report Lost</Link>
          </Button>
          <Button asChild>
            <Link href="/report/found">Report Found</Link>
          </Button>
        </div>
      </div>

      <SearchFilter
        query={query}
        onQuery={setQuery}
        category={category}
        onCategory={setCategory}
        location={location}
        onLocation={setLocation}
        type={type}
        onType={setType}
      />

      <Tabs value={type} onValueChange={(v) => setType(v as any)} className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="lost">Lost</TabsTrigger>
          <TabsTrigger value="found">Found</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="space-y-4">
          {isLoading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : filtered.length === 0 ? (
            <Empty
              title="No items found"
              description="Try adjusting your search or add a new report."
              ctaLabel="Report Lost Item"
              ctaHref="/report/lost"
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {filtered.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </TabsContent>
        <TabsContent value="lost">
          <div className="grid gap-4 sm:grid-cols-2">
            {filtered
              .filter((i) => i.kind === "lost")
              .map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
          </div>
        </TabsContent>
        <TabsContent value="found">
          <div className="grid gap-4 sm:grid-cols-2">
            {filtered
              .filter((i) => i.kind === "found")
              .map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
