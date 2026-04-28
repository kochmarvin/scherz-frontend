import type { JSX } from 'react'
import { Button } from './ui/button'
import { ArrowLeftIcon } from 'lucide-react'

type PageHeaderProps = {
  header: string
  children?: JSX.Element
  description?: string
  backButton?: boolean
  onBack?: () => void
}

const PageHeader = ({
  children,
  header,
  description,
  backButton,
  onBack,
}: PageHeaderProps) => {
  return (
    <div className="border-border bg-background border-b py-4 md:py-6 mb-6">
      <div className="mx-auto flex flex-col gap-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-2">
            {backButton && (
              <Button variant="ghost" size="icon-lg" onClick={onBack}>
                <ArrowLeftIcon className="size-4" />
              </Button>
            )}
            <div className="space-y-2">
              <h1 className="text-2xl font-bold tracking-tight">{header}</h1>
              {description && (
                <p className="text-muted-foreground text-sm ">{description}</p>
              )}
            </div>
          </div>
          <div className="flex flex-row-reverse justify-end gap-2 md:flex-row">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export { PageHeader }
