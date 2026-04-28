import * as React from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '#/components/ui/dialog'
import { cn } from '@/lib/utils'

export interface FormDialogHandle<T> {
  open: (values?: T) => void
}

interface FormDialogProps<T> {
  children?: React.ReactNode | ((triggerOpen: () => void) => React.ReactNode)
  form: React.ComponentType<{
    initialValues?: T
    setOpen: (open: boolean) => void
    onCreate?: (id: string) => void
    onSave?: (value: T) => void
  }>
  initialValues?: T
  title: string
  description?: string
  fullSize?: boolean
  onCreate?: (id: string) => void
  onSave?: (value: T) => void
  size?: 'default' | 'lg'
}

const useFormDialog = <T,>(
  {
    children,
    form: Form,
    initialValues: propInitialValues,
    title,
    description,
    onCreate,
    onSave,
    fullSize = false,
    size = 'default',
  }: FormDialogProps<T>,
  ref: React.Ref<FormDialogHandle<T>>,
) => {
  const [open, setOpen] = React.useState(false)
  const [initialValues, setInitialValues] = React.useState<T | undefined>(
    propInitialValues,
  )
  const [formInstanceKey, setFormInstanceKey] = React.useState(0)

  React.useImperativeHandle(ref, () => ({
    open: (values?: T) => {
      setFormInstanceKey((k) => k + 1)
      setInitialValues(values)
      setOpen(true)
    },
  }))

  const triggerOpen = () => {
    setFormInstanceKey((k) => k + 1)
    setInitialValues(propInitialValues)
    setOpen(true)
  }

  return (
    <>
      {open && (
        <div className="w-[1000%] h-[400%] -translate-y-1/4 -left-full -translate-x-1/4 mb-0 data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs fixed inset-0 isolate z-50"></div>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        {typeof children === 'function'
          ? children(triggerOpen)
          : children && (
              <DialogTrigger
                nativeButton={false}
                onClick={triggerOpen}
                render={<div>{children}</div>}
              ></DialogTrigger>
            )}
        <DialogContent
          className={cn(
            fullSize &&
              'flex flex-col max-w-[calc(100vw-2rem)] sm:max-w-[calc(100vw-2rem)] lg:max-w-[calc(100vw-2rem)] w-[calc(100vw-2rem)] h-[calc(100vh-10rem)]',

            size === 'lg' && 'lg:max-w-3xl',
          )}
        >
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            {description && (
              <DialogDescription>{description}</DialogDescription>
            )}
          </DialogHeader>
          <Form
            key={formInstanceKey}
            initialValues={initialValues}
            setOpen={setOpen}
            onCreate={onCreate}
            onSave={onSave}
          />
        </DialogContent>
      </Dialog>
    </>
  )
}

const FormDialog = React.forwardRef(useFormDialog) as <T>(
  props: FormDialogProps<T> & { ref?: React.Ref<FormDialogHandle<T>> },
) => React.ReactElement

export { FormDialog }
