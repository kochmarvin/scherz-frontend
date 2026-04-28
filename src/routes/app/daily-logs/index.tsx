import { PageHeader } from '#/components/PageHeader'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/app/daily-logs/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <PageHeader
      header="Tagesprotokolle"
      description="Innenputz und Fassade: Arbeitszeiten, Partien, Stunden und Tagesleistungen."
    />
  )
}
