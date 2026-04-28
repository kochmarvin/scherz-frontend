import type { Table as TanStackTable } from '@tanstack/react-table'

import type { CustomerListRow } from '#/components/tables/customers/columns'
import type { DataTableFilterContext } from '#/components/tables/data-table'
import { Field, FieldGroup, FieldLabel } from '#/components/ui/field'
import { Input } from '#/components/ui/input'

const EMAIL_COLUMN_ID = 'email'

export type CustomerEmailFilterBarProps = {
  table: TanStackTable<CustomerListRow>
  filterContext: DataTableFilterContext
}

export function CustomerEmailFilterBar({
  table,
  filterContext,
}: CustomerEmailFilterBarProps) {
  const value =
    filterContext.getColumnFilterValue(EMAIL_COLUMN_ID) ??
    (table.getColumn(EMAIL_COLUMN_ID)?.getFilterValue() as string | undefined) ??
    ''

  const setValue = (next: string) => {
    filterContext.setColumnFilterValue(EMAIL_COLUMN_ID, next)
  }

  return (
    <FieldGroup>
      <div className="grid w-full max-w-2xl grid-cols-1 gap-5">
        <Field>
          <FieldLabel htmlFor="customer-filter-email">
            Suche nach E-Mail
          </FieldLabel>
          <Input
            id="customer-filter-email"
            type="search"
            name="customer-filter-email"
            autoComplete="off"
            placeholder="z. B. scherz, @gmx.at oder wien.gv"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </Field>
      </div>
    </FieldGroup>
  )
}
