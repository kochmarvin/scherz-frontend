import { PageHeader } from '#/components/PageHeader'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/app/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <PageHeader
      header="Dashboard"
      description="Übersicht über offene Projekte, Bestellungen, Termine, Aktivitäten, Kostenstatus und Forecast-Hinweise."
    />
  )
}
