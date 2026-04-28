import { CustomerEmailFilterBar } from '#/components/filter/customer/customer-email-filter-bar'
import { PageHeader } from '#/components/PageHeader'
import {
  customerColumns,
  mockCustomerRows,
} from '#/components/tables/customers/columns'
import { DataTable } from '#/components/tables/data-table'
import { Button } from '#/components/ui/button'
import { createFileRoute, Link } from '@tanstack/react-router'
import { PlusCircleIcon } from 'lucide-react'

export const Route = createFileRoute('/app/customers/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <PageHeader
        header="Kunden"
        description="Übersicht Ihrer Kunden und Ansprechpartner"
      >
        <Link to="/app/customers/new">
          <Button>
            <PlusCircleIcon data-icon="inline-start" />
            Neuer Kunde
          </Button>
        </Link>
      </PageHeader>

      <DataTable columns={customerColumns} data={mockCustomerRows}>
        {(table, filterContext) => (
          <CustomerEmailFilterBar table={table} filterContext={filterContext} />
        )}
      </DataTable>
    </>
  )
}
