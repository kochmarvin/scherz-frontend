import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '#/components/ui/button'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-2xl font-semibold tracking-tight">Scherz Bau</h1>
      <p className="text-muted-foreground text-center text-sm max-w-md">
        Web-basiertes Unternehmenssystem. Melden Sie sich an, um fortzufahren.
      </p>
      <Link to="/app">
        <Button>Zur Anwendung</Button>
      </Link>
    </div>
  )
}
