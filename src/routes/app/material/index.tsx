import { PageHeader } from '#/components/PageHeader'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/app/material/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <PageHeader
      header="Material-Stammdaten"
      description="Stückware mit Einheit, Preisen, Kategorien, Lieferant und Umrechnungswerten."
    />
  )
}
