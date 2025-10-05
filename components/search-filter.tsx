"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { categories } from "@/lib/types"

type Props = {
  query: string
  onQuery: (v: string) => void
  category?: string
  onCategory: (v?: string) => void
  location: string
  onLocation: (v: string) => void
  type: "all" | "lost" | "found"
  onType: (v: "all" | "lost" | "found") => void
}

export default function SearchFilter({
  query,
  onQuery,
  category,
  onCategory,
  location,
  onLocation,
  type,
  onType,
}: Props) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
      <div className="grid gap-1.5">
        <Label htmlFor="q">Search</Label>
        <Input id="q" placeholder="Item name or description" value={query} onChange={(e) => onQuery(e.target.value)} />
      </div>
      <div className="grid gap-1.5">
        <Label>Category</Label>
        <Select value={category} onValueChange={(v) => onCategory(v)}>
          <SelectTrigger>
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="loc">Location</Label>
        <Input
          id="loc"
          placeholder="Hall, building, etc."
          value={location}
          onChange={(e) => onLocation(e.target.value)}
        />
      </div>
      <div className="grid gap-1.5">
        <Label>Type</Label>
        <Select value={type} onValueChange={(v) => onType(v as any)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="lost">Lost</SelectItem>
            <SelectItem value="found">Found</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
