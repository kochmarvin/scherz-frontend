import { PageHeader } from '#/components/PageHeader'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/app/partners/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <PageHeader
      header="Firmen / Geschäftspartner"
      description="Lieferanten, Lager, Hersteller und sonstige Geschäftspartner."
    />
  )
}
