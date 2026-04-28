import { useStore } from '@tanstack/react-form'

import { Button } from '#/components/ui/button'
import { useFormContext } from '#/hooks/form-context'
import { Spinner } from '#/components/ui/spinner'
import { m } from '#/paraglide/messages'

export interface FormSubmitButtonProps {
  label: string
  loadingLabel?: string
  className?: string
  disabled?: boolean
}

export function FormSubmitButton({
  label,
  loadingLabel,
  className,
  disabled = false,
}: FormSubmitButtonProps) {
  const form = useFormContext()
  const isSubmitting = useStore(form.store, (state) => state.isSubmitting)
  const resolvedLoadingLabel = loadingLabel ?? m.form_submit_loading()

  return (
    <Button
      type="submit"
      disabled={isSubmitting || disabled}
      className={className}
    >
      {isSubmitting ? (
        <span className="flex items-center gap-2">
          <Spinner></Spinner>
          {resolvedLoadingLabel}
        </span>
      ) : (
        label
      )}
    </Button>
  )
}
