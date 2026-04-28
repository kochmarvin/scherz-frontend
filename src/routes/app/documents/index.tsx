import { PageHeader } from '#/components/PageHeader'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/app/documents/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <PageHeader
      header="Dokumente"
      description="Projektbezogene Dateien, Protokolle, Anhänge und generierte Dokumente."
    />
  )
}
