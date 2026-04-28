import * as React from 'react'

import type { Column } from '@tanstack/react-table'
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useMemo } from 'react'

type DataTableSortableHeaderProps<TData, TValue> = {
  column: Column<TData, TValue>
  label: React.ReactNode
  className?: string
}

export function DataTableSortableHeader<TData, TValue>({
  column,
  label,
  className,
}: DataTableSortableHeaderProps<TData, TValue>) {
  if (!column.getCanSort()) {
    return <div className={cn(className)}>{label}</div>
  }

  const isSorted = useMemo(() => column.getIsSorted(), [column.getIsSorted()])

  function handleClick() {
    if (isSorted === false) {
      column.toggleSorting(false)
    } else if (isSorted === 'asc') {
      column.toggleSorting(true)
    } else {
      column.clearSorting()
    }
  }

  const ariaLabel =
    isSorted === 'asc'
      ? 'Sortierung: absteigend'
      : isSorted === 'desc'
        ? 'Sortierung entfernen'
        : 'Sortierung: aufsteigend'

  return (
    <Button
      type="button"
      variant="ghost"
      className={cn('-ml-3', className)}
      onClick={handleClick}
      aria-label={ariaLabel}
    >
      {label}
      {isSorted === 'asc' ? (
        <ArrowUp className="ml-2 h-4 w-4 shrink-0" aria-hidden />
      ) : isSorted === 'desc' ? (
        <ArrowDown className="ml-2 h-4 w-4 shrink-0" aria-hidden />
      ) : null}
    </Button>
  )
}
