import { CustomerForm } from '#/forms/customer/customer-form'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/app/customers/new')({
  component: RouteComponent,
})

function RouteComponent() {
  return <CustomerForm />
}
