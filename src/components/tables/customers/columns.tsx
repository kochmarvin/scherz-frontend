import type { ColumnDef, FilterFn } from '@tanstack/react-table'

import { DataTableSortableHeader } from '#/components/tables/data-table-sorting-header'

/** Zeile für die Kundenliste (Prototyp – reduziert auf Listen-relevante Felder). */
export type CustomerListRow = {
  id: string
  customerNumber: string
  name: string
  email: string
  city: string
  customerTypeLabel: string
}

const emailContainsFilter: FilterFn<CustomerListRow> = (
  row,
  columnId,
  filterValue,
) => {
  const raw = row.getValue(columnId) as string
  const q = String(filterValue ?? '')
    .trim()
    .toLowerCase()
  if (!q) return true
  return String(raw).toLowerCase().includes(q)
}

export const customerColumns: ColumnDef<CustomerListRow>[] = [
  {
    accessorKey: 'customerNumber',
    header: ({ column }) => (
      <DataTableSortableHeader column={column} label="Kundennummer" />
    ),
    cell: ({ row }) => (
      <span className="font-mono text-sm tabular-nums">
        {row.original.customerNumber}
      </span>
    ),
  },
  {
    accessorKey: 'name',
    header: ({ column }) => (
      <DataTableSortableHeader column={column} label="Name" />
    ),
  },
  {
    accessorKey: 'email',
    filterFn: emailContainsFilter,
    header: ({ column }) => (
      <DataTableSortableHeader column={column} label="E-Mail" />
    ),
    cell: ({ row }) => (
      <a
        href={`mailto:${row.original.email}`}
        className="text-primary hover:underline"
        onClick={(e) => e.stopPropagation()}
      >
        {row.original.email}
      </a>
    ),
  },
  {
    accessorKey: 'city',
    header: ({ column }) => (
      <DataTableSortableHeader column={column} label="Ort" />
    ),
  },
  {
    accessorKey: 'customerTypeLabel',
    header: ({ column }) => (
      <DataTableSortableHeader column={column} label="Kundenart" />
    ),
    cell: ({ row }) => (
      <span className="text-muted-foreground">
        {row.original.customerTypeLabel}
      </span>
    ),
  },
]

/** Demo-Daten für den Kunden-Prototyp (Österreich / DACH). */
export const mockCustomerRows: CustomerListRow[] = [
  {
    id: 'c1',
    customerNumber: 'K-10402',
    name: 'Scherz Bau GmbH',
    email: 'office@scherz-bau.at',
    city: 'Wien',
    customerTypeLabel: 'Unternehmen / Firma',
  },
  {
    id: 'c2',
    customerNumber: 'K-10403',
    name: 'Musterfamilie Huber',
    email: 'familie.huber@gmx.at',
    city: 'Graz',
    customerTypeLabel: 'Privatperson',
  },
  {
    id: 'c3',
    customerNumber: 'K-10404',
    name: 'Stadt Wien – MA 37',
    email: 'vergabe@wien.gv.at',
    city: 'Wien',
    customerTypeLabel: 'Öffentlicher Auftraggeber',
  },
  {
    id: 'c4',
    customerNumber: 'K-10405',
    name: 'AlpenProjekt Entwicklungs GmbH',
    email: 'projekte@alpenprojekt.at',
    city: 'Innsbruck',
    customerTypeLabel: 'Bauträger / Projektentwickler',
  },
  {
    id: 'c5',
    customerNumber: 'K-10406',
    name: 'Wohnbau Genossenschaft Süd',
    email: 'kontakt@wb-sued.at',
    city: 'Klagenfurt',
    customerTypeLabel: 'Sonstiges',
  },
  {
    id: 'c6',
    customerNumber: 'K-10407',
    name: 'TechnoHandel Berger & Söhne',
    email: 'einkauf@techno-berger.at',
    city: 'Linz',
    customerTypeLabel: 'Unternehmen / Firma',
  },
  {
    id: 'c7',
    customerNumber: 'K-10408',
    name: 'Familie Novak / Einfamilienhaus',
    email: 's.novak@outlook.com',
    city: 'Salzburg',
    customerTypeLabel: 'Familie / Privatgemeinschaft',
  },
]
