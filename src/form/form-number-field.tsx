import { useCallback, useEffect, useRef, useState } from 'react'
import { useStore } from '@tanstack/react-form'

import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from '#/components/ui/field'
import { Input } from '#/components/ui/input'
import { useFieldContext } from '#/hooks/form-context'

function parseNumberInput(raw: string): number | null {
  const trimmed = raw.trim()
  if (trimmed === '') return null
  const num = Number(trimmed.replace(/,/g, '.'))
  if (Number.isNaN(num)) return null
  return num
}

export interface FormNumberFieldProps {
  label?: string
  placeholder?: string
  min?: number
  max?: number
  step?: number
  required?: boolean
  onChange?: (value: number | undefined) => void
  disabled?: boolean
}

export function FormNumberField({
  label,
  placeholder,
  min,
  max,
  step,
  required = false,
  onChange,
  disabled = false,
}: FormNumberFieldProps) {
  const field = useFieldContext<number>()
  const errors = useStore(field.store, (state) => state.meta.errors)
  const hasError = field.state.meta.isTouched && errors.length > 0

  const formValue = field.state.value
  const [inputStr, setInputStr] = useState(() =>
    formValue === undefined || formValue === null ? '' : String(formValue),
  )
  const lastFormValueRef = useRef(formValue)
  const inputStrRef = useRef(inputStr)
  inputStrRef.current = inputStr

  // Sync display from form when value was set from outside (e.g. reset, initial)
  useEffect(() => {
    if (formValue === lastFormValueRef.current) return
    lastFormValueRef.current = formValue
    setInputStr(
      formValue === undefined || formValue === null ? '' : String(formValue),
    )
  }, [formValue])

  const handleChange = useCallback(
    (raw: string) => {
      setInputStr(raw)
      const parsed = parseNumberInput(raw)
      if (raw.trim() === '') {
        lastFormValueRef.current = undefined as unknown as number
        field.handleChange(undefined as unknown as number)
      } else if (parsed !== null) {
        lastFormValueRef.current = parsed
        field.handleChange(parsed)
      }
    },
    [field],
  )

  const handleBlur = useCallback(() => {
    const raw = inputStrRef.current
    const parsed = parseNumberInput(raw)
    if (parsed !== null) {
      setInputStr(String(parsed))
      lastFormValueRef.current = parsed
      field.handleChange(parsed)
    } else if (raw.trim() === '') {
      lastFormValueRef.current = undefined as unknown as number
      field.handleChange(undefined as unknown as number)
    }
    field.handleBlur()
  }, [field])

  const onInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      handleChange(e.target.value)
      onChange?.(parseNumberInput(e.target.value) ?? undefined)
    },
    [handleChange, onChange],
  )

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
          type="text"
          inputMode="decimal"
          value={inputStr}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          onBlur={handleBlur}
          onChange={onInputChange}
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
