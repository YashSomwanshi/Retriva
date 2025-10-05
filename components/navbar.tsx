"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useSession } from "@/hooks/use-session"
import { logout } from "@/lib/auth"
import { cn } from "@/lib/utils"

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/report/lost", label: "Report Lost" },
  { href: "/report/found", label: "Report Found" },
  { href: "/notifications", label: "Notifications" },
]

export default function Navbar() {
  const pathname = usePathname()
  const { session, mutate } = useSession()
  const router = useRouter()
  const isAdmin = session?.user.role === "admin"

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-semibold text-primary">
          Retriva
        </Link>
        <nav className="flex items-center gap-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "inline-flex h-9 items-center border-b-2 border-transparent px-1 text-sm text-muted-foreground transition-colors hover:text-foreground hover:border-primary",
                pathname?.startsWith(l.href) && "text-foreground border-primary",
              )}
            >
              {l.label}
            </Link>
          ))}
          {isAdmin && (
            <Link
              href="/admin"
              className={cn(
                "inline-flex h-9 items-center border-b-2 border-transparent px-1 text-sm text-muted-foreground transition-colors hover:text-foreground hover:border-primary",
                pathname?.startsWith("/admin") && "text-foreground border-primary",
              )}
            >
              Admin
            </Link>
          )}
          <div className="ml-3">
            {session ? (
              <div className="flex items-center gap-2">
                <span className="hidden text-sm text-muted-foreground sm:inline">
                  {session.user.name || session.user.email}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    logout()
                    mutate()
                    router.push("/")
                  }}
                >
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button asChild size="sm" variant="ghost">
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild size="sm">
                  <Link href="/register">Sign up</Link>
                </Button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}
