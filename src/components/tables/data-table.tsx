import { Children, cloneElement, isValidElement, useState } from 'react'

import {
  type ColumnDef,
  type ColumnFiltersState,
  type Row,
  type SortingState,
  type Table as TanStackTable,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '../ui/button'
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react'

export type GlobalFilterFn<TData> = (
  row: Row<TData>,
  columnId: string,
  filterValue: unknown,
) => boolean

export type DataTableFilterContext = {
  globalFilter: string
  setGlobalFilter: (value: string) => void
  getColumnFilterValue: (columnId: string) => string
  setColumnFilterValue: (columnId: string, value: string) => void
}

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  disablePagination?: boolean
  /** Optional global filter; when set, filter bar can use table.setGlobalFilter. */
  globalFilterFn?: GlobalFilterFn<TData>
  children?:
    | React.ReactNode
    | ((
        table: TanStackTable<TData>,
        filterContext: DataTableFilterContext,
      ) => React.ReactNode)
}

export function DataTable<TData, TValue>({
  columns,
  data,
  disablePagination,
  globalFilterFn,
  children,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState('')

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    ...(disablePagination
      ? {}
      : { getPaginationRowModel: getPaginationRowModel() }),
    columnResizeMode: 'onChange',
    enableColumnResizing: true,
    defaultColumn: {
      size: 20,
      minSize: 20,
      maxSize: Number.MAX_SAFE_INTEGER,
    },
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    ...(globalFilterFn != null && { globalFilterFn }),
    onGlobalFilterChange: setGlobalFilter,
    state: {
      sorting,
      columnFilters,
      globalFilter,
      columnVisibility: Object.fromEntries(
        columns.map((c) => [
          c.id,
          !(c.meta as { hidden?: boolean } | undefined)?.hidden,
        ]),
      ),
    },
  })

  const filterContext: DataTableFilterContext = {
    globalFilter,
    setGlobalFilter,
    getColumnFilterValue: (columnId) =>
      (columnFilters.find((f) => f.id === columnId)?.value as string) ?? '',
    setColumnFilterValue: (columnId, value) => {
      setColumnFilters((prev) => {
        const rest = prev.filter((f) => f.id !== columnId)
        return value ? [...rest, { id: columnId, value }] : rest
      })
    },
  }

  const renderedFilters = (() => {
    if (!children) return null

    if (typeof children === 'function') {
      return (
        children as (
          tbl: TanStackTable<TData>,
          ctx: DataTableFilterContext,
        ) => React.ReactNode
      )(table, filterContext)
    }

    return Children.map(children, (child) => {
      if (!isValidElement(child)) return child

      type ChildProps = {
        table?: TanStackTable<TData>
        filterContext?: DataTableFilterContext
      }
      const typedChild = child as React.ReactElement<ChildProps>

      if (typedChild.props.table) return typedChild
      return cloneElement(typedChild, { table, filterContext })
    })
  })()

  return (
    <div>
      <div className="flex items-center not-empty:mb-5 gap-5">
        {renderedFilters}
      </div>

      <div className="mobile-card-table rounded-md border max-w-screen overflow-x-auto">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead
                      key={header.id}
                      colSpan={header.colSpan}
                      style={{ width: `${header.getSize()}px` }}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                  className="even:bg-muted/50"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      style={{ width: `${cell.column.getSize()}px` }}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  Keine Einträge
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {!disablePagination && (
        <div className="py-4">
          <div className="flex items-center justify-between px-2">
            <div className="text-muted-foreground flex-1 text-sm"></div>
            <div className="flex items-center space-x-6 lg:space-x-8">
              <div className="flex w-[100px] items-center justify-center text-sm font-medium">
                Seite {table.getState().pagination.pageIndex + 1} von{' '}
                {table.getPageCount()}
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="hidden size-8 lg:flex"
                  onClick={() => table.setPageIndex(0)}
                  disabled={!table.getCanPreviousPage()}

                >
                  <span className="sr-only">Erste Seite</span>
                  <ChevronsLeft />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8"
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                >
                  <span className="sr-only">Vorherige Seite</span>
                  <ChevronLeft />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8"
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                  
                >
                  <span className="sr-only">Nächste Seite</span>
                  <ChevronRight />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="hidden size-8 lg:flex"
                  onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                  disabled={!table.getCanNextPage()}
                  
                >
                  <span className="sr-only">Letzte Seite</span>
                  <ChevronsRight />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
