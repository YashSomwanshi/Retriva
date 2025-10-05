"use client"

import useSWR from "swr"
import { getNotifications } from "@/lib/data"

export function useNotifications(userId?: string) {
  const key = userId ? ["notifications", userId] : null
  const { data, mutate } = useSWR(key, () => getNotifications(userId))
  return { notifications: data ?? [], mutate }
}
