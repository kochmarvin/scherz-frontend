import { PageHeader } from '#/components/PageHeader'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/app/projects/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <PageHeader
      header="Projekte"
      description="Projektdeckblatt, Status, Leistungsbereiche, Termine, Bestellungen und Dokumente."
    />
  )
}
