import { PageHeader } from '#/components/PageHeader'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/app/loose-material/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <PageHeader
      header="Lose Materialien / Silo-Stammdaten"
      description="Lose Materialien inkl. Lieferant, Losepreis, Palettenpreis und Silo-Parameter."
    />
  )
}
