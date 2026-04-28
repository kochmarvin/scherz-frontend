import * as React from 'react'
import { cn } from '#/lib/utils'

export function FormSection({
  title,
  description,
  children,
  action,
  orientation = 'horizontal',
}: {
  title: string
  description: string
  action?: React.ReactNode
  children: React.ReactNode
  orientation?: 'horizontal' | 'vertical'
}) {
  const isVertical = orientation === 'vertical'

  return (
    <section
      className={cn(
        'flex flex-1',
        isVertical
          ? 'flex flex-col gap-4'
          : 'flex flex-col lg:flex-row gap-6 lg:gap-10 lg:items-start',
      )}
    >
      <div
        className={cn(
          isVertical
            ? 'flex items-center justify-between gap-4'
            : 'flex flex-col gap-2 lg:max-w-1/3 lg:basis-1/3',
        )}
      >
        <div className="flex flex-col gap-2">
          <div className="text-xl font-medium">{title}</div>
          <div className="text-sm text-muted-foreground">{description}</div>
        </div>

        {isVertical && action ? (
          <div className="shrink-0 flex justify-end">{action}</div>
        ) : null}
      </div>

      <div className={cn(isVertical ? 'w-full' : 'flex-1')}>{children}</div>
    </section>
  )
}
