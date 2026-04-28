import { useStore } from '@tanstack/react-form'

import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from '#/components/ui/field'
import { Input } from '#/components/ui/input'
import { useFieldContext } from '#/hooks/form-context'

export interface FormTimeFieldProps {
  label?: string
  required?: boolean
  disabled?: boolean
}

export function FormTimeField({
  label,
  required = false,
  disabled = false,
}: FormTimeFieldProps) {
  const field = useFieldContext<string>()
  const errors = useStore(field.store, (state) => state.meta.errors)
  const hasError = field.state.meta.isTouched && errors.length > 0

  // Normalize to `HH:mm` for display. Some upstream values may include
  // fractions (e.g. `12:34.000`) which would otherwise show seconds/millis.
  const value = field.state.value ?? ''
  const hhmm =
    typeof value === 'string'
      ? value.includes('.')
        ? value.split('.')[0]!.slice(0, 5)
        : value.slice(0, 5)
      : ''

  return (
    <Field data-invalid={hasError ? true : undefined}>
      {label && (
        <FieldLabel htmlFor={field.name}>
          <span>
            {label}
            {required ? (
              <span className="text-destructive" aria-hidden>
                *
              </span>
            ) : null}
          </span>
        </FieldLabel>
      )}
      <FieldContent>
        <Input
          id={field.name}
          name={field.name}
          type="time"
          value={hhmm}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
          aria-invalid={hasError}
          disabled={disabled}
          step={60}
          className="appearance-none bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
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
