import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="space-y-10">
      <header className="rounded-xl border bg-primary/5 px-6 py-8 text-center md:px-10 md:py-12">
        <div className="mb-4 flex justify-center">
          <span className="inline-flex items-center rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
            Built for campuses
          </span>
        </div>
        <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
          Retriva — Campus Lost &amp; Found
        </h1>
        <p className="text-pretty mx-auto mt-3 max-w-2xl text-muted-foreground">
          Report lost items, register found belongings, and get matched automatically.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Button asChild>
            <Link href="/dashboard">Open Dashboard</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/report/lost">Report Lost Item</Link>
          </Button>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <Card className="transition-shadow hover:shadow-md">
          <CardHeader>
            <CardTitle>Report</CardTitle>
            <CardDescription>Log lost or found items in seconds.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Capture item name, category, location, date, and a description to help others identify it.
            </p>
          </CardContent>
        </Card>

        <Card className="border-primary/20 transition-shadow hover:shadow-md">
          <CardHeader>
            <CardTitle>Match</CardTitle>
            <CardDescription>Smart suggestions for likely matches.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Retriva compares item name, category, date, and location to surface possible matches.
            </p>
          </CardContent>
        </Card>

        <Card className="transition-shadow hover:shadow-md">
          <CardHeader>
            <CardTitle>Notify</CardTitle>
            <CardDescription>Get alerts for potential matches.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Stay updated via your Notifications and quickly resolve claims with admins.
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="rounded-xl border bg-secondary px-6 py-6 md:px-10 md:py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="text-center md:text-left">
            <h2 className="text-pretty text-xl font-semibold">Ready to reunite items faster?</h2>
            <p className="text-sm text-muted-foreground">
              Start by logging your first lost or found item and let Retriva do the rest.
            </p>
          </div>
          <div className="flex gap-3">
            <Button asChild>
              <Link href="/report/found">Report Found</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/report/lost">Report Lost</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
