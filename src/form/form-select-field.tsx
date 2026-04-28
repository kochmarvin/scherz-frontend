import { useStore } from '@tanstack/react-form'

import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from '#/components/ui/field'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'
import { useFieldContext } from '#/hooks/form-context'

export interface FormSelectFieldOption {
  value: string
  label: string
}

export interface FormSelectFieldProps {
  label?: string
  placeholder?: string
  options: FormSelectFieldOption[]
  allowDeselect?: boolean
  required?: boolean
  onValueChange?: (value: string | null | undefined) => void
  disabled?: boolean
}

export function FormSelectField({
  label,
  placeholder,
  options,
  allowDeselect,
  required = false,
  onValueChange,
  disabled = false,
}: FormSelectFieldProps) {
  const field = useFieldContext<string | null | undefined>()
  const errors = useStore(field.store, (state) => state.meta.errors)
  const hasError = field.state.meta.isTouched && errors.length > 0
  const value = field.state.value ?? null

  const items =
    placeholder && allowDeselect
      ? [{ value: null, label: placeholder }, ...options]
      : options

  const handleChange = (next: string | null | undefined) => {
    field.handleChange(next ?? undefined)
    onValueChange?.(next ?? undefined)
  }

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
        <Select
          value={value}
          onValueChange={handleChange}
          items={items}
        >
          <SelectTrigger
            id={field.name}
            className="w-full"
            aria-invalid={hasError}
            disabled={disabled}
          >
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            {items.map((opt) => (
              <SelectItem
                key={opt.value ?? '__placeholder__'}
                value={opt.value}
                onClick={() => field.validate('blur')}
              >
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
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
