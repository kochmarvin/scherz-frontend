import { PageHeader } from '#/components/PageHeader'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/app/settings/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <PageHeader
      header="Einstellungen"
      description="Listen, Standardtexte, E-Mail-Vorlagen, Anreden, Kategorien und Kennzahlen."
    />
  )
}
