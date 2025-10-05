export type Role = "user" | "admin"

export type User = {
  id: string
  name?: string
  email: string
  password_hash?: string
  role: Role
}

export type BaseItem = {
  id: string
  user_id: string
  item_name: string
  category: string
  description?: string
  location?: string
  date?: string
  image_url?: string
  status?: string
}

export type Item = BaseItem & { kind: "lost" | "found" }

export type Notification = {
  id: string
  user_id: string
  title: string
  message: string
  created_at: number
}

export const categories = ["Electronics", "Clothing", "Accessories", "ID Cards", "Books", "Others"] as const
