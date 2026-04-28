import { PageHeader } from '#/components/PageHeader'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/app/orders/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <PageHeader
      header="Bestellungen"
      description="Material- und Silo-Bestellungen anlegen, bearbeiten, versenden und nachverfolgen."
    />
  )
}
