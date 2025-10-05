"use client"

import useSWR from "swr"
import { getLostItems, getFoundItems } from "@/lib/data"

export function useItems() {
  const lost = useSWR("lost_items", getLostItems)
  const found = useSWR("found_items", getFoundItems)

  return {
    lostItems: lost.data || [],
    foundItems: found.data || [],
    isLoading: lost.isLoading || found.isLoading,
    mutateAll: async () => {
      await Promise.all([lost.mutate(), found.mutate()])
    },
  }
}
