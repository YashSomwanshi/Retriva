"use client"

import useSWR from "swr"
import { getSession } from "@/lib/auth"

const fetchSession = async () => getSession()

export function useSession() {
  const { data, mutate, isLoading } = useSWR("session", fetchSession)
  return { session: data ?? null, mutate, isLoading }
}
