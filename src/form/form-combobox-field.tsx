import { useCallback, useMemo, useState } from 'react'
import { useStore } from '@tanstack/react-form'

import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from '#/components/ui/field'
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxCollection,
  useComboboxAnchor,
} from '#/components/ui/combobox'
import { useFieldContext } from '#/hooks/form-context'
import { m } from '#/paraglide/messages'

export interface FormComboboxFieldOption {
  value: string
  label: string
}

export interface FormComboboxFieldProps {
  label: string
  placeholder?: string
  options: FormComboboxFieldOption[]
  required?: boolean
  onChange?: (value: string) => void
  disabled?: boolean
}

export function FormComboboxField({
  label,
  placeholder,
  options,
  required = false,
  onChange,
  disabled = false,
}: FormComboboxFieldProps) {
  const field = useFieldContext<string | null | undefined>()
  const errors = useStore(field.store, (state) => state.meta.errors)
  const hasError = field.state.meta.isTouched && errors.length > 0
  const value = field.state.value ?? null
  const anchorRef = useComboboxAnchor()
  const [inputValue, setInputValue] = useState('')

  const handleValueChange = useCallback(
    (next: string | null | undefined) => {
      field.handleChange(next ?? undefined)
      if (next != null) onChange?.(next)
      field.validate('blur')
    },
    [field, onChange],
  )

  const items = useMemo(
    () => options.map((opt) => ({ value: opt.value, label: opt.label })),
    [options],
  )

  const filteredByQuery = useMemo(() => {
    if (!inputValue.trim()) return items
    const q = inputValue.trim().toLowerCase()
    return items.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        String(opt.value).toLowerCase().includes(q),
    )
  }, [items, inputValue])

  const itemToStringLabel = useCallback(
    (val: string | null | undefined) => {
      const opt = options.find((o) => o.value === val)
      return opt?.label ?? (val != null ? String(val) : '')
    },
    [options],
  )

  return (
    <Field data-invalid={hasError ? true : undefined}>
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
      <FieldContent>
        <Combobox
          value={value}
          onValueChange={handleValueChange}
          items={items}
          itemToStringLabel={itemToStringLabel}
          onInputValueChange={(next) => setInputValue(next)}
          filter={() => true}
          filteredItems={filteredByQuery}
          disabled={disabled}
        >
          <div ref={anchorRef} className="w-full min-w-0">
            <ComboboxInput
              id={field.name}
              aria-invalid={hasError}
              // Constrain to parent width; avoid content-driven sizing.
              className="w-[calc(100%-5px)] min-w-0"
              placeholder={placeholder}
              showClear={Boolean(value)}
            />
          </div>
          <ComboboxContent anchor={anchorRef}>
            <ComboboxList>
              <ComboboxCollection>
                {(item: { value: string; label: string }) => (
                  <ComboboxItem
                    key={item.value}
                    value={item.value}
                    onClick={() => field.validate('change')}
                  >
                    {item.label}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxList>
            <ComboboxEmpty>
              <span className="text-muted-foreground text-sm">
                {m.form_multiselect_no_results()}
              </span>
            </ComboboxEmpty>
          </ComboboxContent>
        </Combobox>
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
