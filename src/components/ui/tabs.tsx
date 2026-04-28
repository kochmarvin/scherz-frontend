import { Tabs as TabsPrimitive } from '@base-ui/react/tabs'
import { cva, type VariantProps } from 'class-variance-authority'
import { useEffect, useState } from 'react'

import { cn } from '@/lib/utils'
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '#/components/ui/hover-card'

function Tabs({
  className,
  orientation = 'horizontal',
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn(
        'gap-2 group/tabs flex',
        orientation === 'horizontal' ? 'flex-col' : 'flex-row',
        className,
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  'rounded-lg p-[3px] data-[variant=line]:rounded-none group/tabs-list text-muted-foreground inline-flex items-center justify-center',
  {
    variants: {
      variant: {
        default: 'bg-muted',
        line: 'gap-1 bg-transparent',
      },
      orientation: {
        horizontal: 'w-fit h-8 flex-row',
        vertical: 'h-fit w-full flex-col',
      },
    },
    defaultVariants: {
      variant: 'default',
      orientation: 'horizontal',
    },
  },
)

function TabsList({
  className,
  variant = 'default',
  orientation = 'horizontal',
  ...props
}: TabsPrimitive.List.Props &
  VariantProps<typeof tabsListVariants> & {
    orientation?: 'horizontal' | 'vertical'
  }) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant, orientation }), className)}
      {...props}
    />
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg:not([class*='size-'])]:size-4 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring text-foreground/60 hover:text-foreground dark:text-muted-foreground dark:hover:text-foreground relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center whitespace-nowrap transition-[colors,opacity] group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start focus-visible:ring-[3px] focus-visible:outline-1 data-disabled:cursor-not-allowed data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        'group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent',
        'data-active:bg-background dark:data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 data-active:text-foreground',
        'after:bg-foreground after:absolute after:opacity-0 after:transition-opacity after:will-change-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-5px] group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-1 group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100',
        'lg:transition-none lg:will-change-auto',
        className,
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn('text-sm flex-1 outline-none', className)}
      {...props}
    />
  )
}

function ResponsiveTabs({
  className,
  tabs,
  fullHeight,
  ...props
}: TabsPrimitive.Root.Props & {
  tabs: { name: string; value: string; content: React.ReactNode, disabled?: boolean, hint?: string }[]
  fullHeight?: boolean
}) {
  const getInitialTab = () => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.slice(1)
      const tabExists = tabs.some((tab) => tab.value === hash)
      if (tabExists) {
        return hash
      }
    }
    return tabs[0]?.value || ''
  }

  const [activeTab, setActiveTab] = useState<string>(getInitialTab)

  const handleValueChange = (value: string) => {
    setActiveTab(value)
    if (typeof window !== 'undefined') {
      window.location.hash = value
    }
  }

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1)
      const tabExists = tabs.some((tab) => tab.value === hash)
      if (tabExists) {
        setActiveTab(hash)
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [tabs])

  return (
    <Tabs
      className={cn(
        'lg:flex-row',
        fullHeight && 'flex-1 min-h-0 flex flex-col',
        className,
      )}
      value={activeTab}
      onValueChange={handleValueChange}
      {...props}
    >
      <TabsList className="lg:bg-background lg:h-full lg:flex-col lg:rounded-none lg:p-0 lg:w-56 lg:border-r lg:border-border lg:sticky lg:top-4 lg:self-start lg:space-y-1 lg:pr-8">
        {tabs.map((tab) => {
          const trigger = (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              disabled={tab.disabled}
              className={cn(
                'cursor-pointer lg:hover:data-active:bg-primary lg:hover:data-active:text-primary-foreground lg:hover:bg-muted lg:hover:text-foreground lg:justify-start lg:border-0 lg:border-primary lg:border-l-2 lg:h-full lg:w-full lg:data-active:bg-primary lg:data-active:text-primary-foreground lg:rounded-lg lg:px-3 lg:py-2 lg:text-left lg:text-sm transition-colors lg:border-none lg:shadow-none! lg:transition-none lg:will-change-auto lg:transform lg:translate-z-0',
              )}
            >
              {tab.name}
            </TabsTrigger>
          )

          if (tab.disabled && tab.hint) {
            return (
              <HoverCard key={tab.value}>
                <HoverCardTrigger render={trigger} />
                <HoverCardContent side="right" align="center">
                  {tab.hint}
                </HoverCardContent>
              </HoverCard>
            )
          }

          return trigger
        })}
      </TabsList>

      {tabs.map((tab) => (
        <TabsContent
          key={tab.value}
          value={tab.value}
          className={cn(
            'lg:pl-6',
            fullHeight && 'flex-1 min-h-0 flex flex-col overflow-auto',
          )}
        >
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  )
}

export {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  tabsListVariants,
  ResponsiveTabs,
}
