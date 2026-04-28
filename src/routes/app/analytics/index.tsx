import { PageHeader } from '#/components/PageHeader'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/app/analytics/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <PageHeader
      header="Auswertungen & Kosten"
      description="Material-, Silo-, Lohnkosten, Kostenprüfung, Leistungsstand und Forecast."
    />
  )
}
