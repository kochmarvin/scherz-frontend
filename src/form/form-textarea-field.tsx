import { useStore } from '@tanstack/react-form'

import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from '#/components/ui/field'
import { Textarea } from '#/components/ui/textarea'
import { useFieldContext } from '#/hooks/form-context'

export interface FormTextareaFieldProps {
  label: string
  placeholder?: string
  rows?: number
  required?: boolean
  disabled?: boolean
}

export function FormTextareaField({
  label,
  placeholder,
  rows = 4,
  required = false,
  disabled = false,
}: FormTextareaFieldProps) {
  const field = useFieldContext<string>()
  const errors = useStore(field.store, (state) => state.meta.errors)
  const hasError = field.state.meta.isTouched && errors.length > 0

  return (
    <Field data-invalid={hasError ? true : undefined}>
      <FieldLabel htmlFor={field.name}>
        <span>
          {label}
          {required ? (
            <span className="text-destructive" aria-hidden>*</span>
          ) : null}
        </span>
      </FieldLabel>
      <FieldContent>
        <Textarea
          id={field.name}
          name={field.name}
          value={field.state.value ?? ''}
          placeholder={placeholder}
          rows={rows}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
          aria-invalid={hasError}
          className='resize-none h-40'
          disabled={disabled}
        />
        {hasError ? (
          <FieldError
            errors={errors.map((e) =>
              typeof e === 'string' ? { message: e } : e,
            )}
          />
        ) : null}
      </FieldContent>
    </Field>
  )
}
