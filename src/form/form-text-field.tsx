import { useStore } from '@tanstack/react-form'

import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from '#/components/ui/field'
import { Input } from '#/components/ui/input'
import { useFieldContext } from '#/hooks/form-context'

export interface FormTextFieldProps {
  label?: string
  placeholder?: string
  type?: 'text' | 'email' | 'password' | 'tel'
  required?: boolean
  disabled?: boolean
}

export function FormTextField({
  label,
  placeholder,
  type = 'text',
  required = false,
  disabled = false,
}: FormTextFieldProps) {
  const field = useFieldContext<string>()
  const errors = useStore(field.store, (state) => state.meta.errors)
  const hasError = field.state.meta.isTouched && errors.length > 0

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
          type={type}
          value={field.state.value ?? ''}
          placeholder={placeholder}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
          aria-invalid={hasError}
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
