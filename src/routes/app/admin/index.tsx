import { PageHeader } from '#/components/PageHeader'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/app/admin/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <PageHeader
      header="Administration"
      description="Benutzer, Rollen, Rechte, Audit-Log, Nummernkreise und Systemparameter."
    />
  )
}
