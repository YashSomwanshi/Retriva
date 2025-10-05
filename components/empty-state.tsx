import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Empty({
  title,
  description,
  ctaLabel,
  ctaHref,
}: {
  title: string
  description?: string
  ctaLabel?: string
  ctaHref?: string
}) {
  return (
    <div className="rounded-lg border bg-card p-10 text-center">
      <h3 className="text-lg font-semibold">{title}</h3>
      {description && <p className="mt-2 text-sm text-muted-foreground">{description}</p>}
      {ctaLabel && ctaHref && (
        <div className="mt-4">
          <Button asChild>
            <Link href={ctaHref}>{ctaLabel}</Link>
          </Button>
        </div>
      )}
    </div>
  )
}
