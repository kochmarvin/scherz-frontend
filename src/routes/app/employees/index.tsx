import { PageHeader } from '#/components/PageHeader'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/app/employees/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <PageHeader
      header="Mitarbeiter & Partien"
      description="Mitarbeiter, Partieführer, Teamgrößen und Zuordnung für Tagesprotokolle."
    />
  )
}
