import { useCallback, useMemo, useState } from 'react'
import { useStore } from '@tanstack/react-form'

import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from '#/components/ui/field'
import { Button } from '#/components/ui/button'
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  useComboboxAnchor,
} from '#/components/ui/combobox'
import { useFieldContext } from '#/hooks/form-context'
import { m } from '#/paraglide/messages'

export interface FormMultiSelectFieldOption {
  value: string
  label: string
}

export interface FormMultiSelectFieldProps {
  label: string
  placeholder?: string
  options: FormMultiSelectFieldOption[]
  /** When true, shows a "Create" button when the search matches no option. */
  hasCreate?: boolean
  /** Called when the user clicks Create with the current search query. */
  onCreate?: (value: string) => void | Promise<void>
  /** Label for the create button (e.g. "Create \"...\""). */
  createButtonLabel?: (query: string) => string
  required?: boolean
  disabled?: boolean
}

export function FormMultiSelectField({
  label,
  placeholder,
  options,
  hasCreate = false,
  onCreate,
  createButtonLabel = (query) => m.form_multiselect_create({ query }),
  required = false,
  disabled = false,
}: FormMultiSelectFieldProps) {
  const field = useFieldContext<string[] | null | undefined>()
  const errors = useStore(field.store, (state) => state.meta.errors)
  const hasError = field.state.meta.isTouched && errors.length > 0
  const value = field.state.value ?? []
  const anchorRef = useComboboxAnchor()
  const [inputValue, setInputValue] = useState('')
  const [createPending, setCreatePending] = useState(false)

  const handleValueChange = useCallback(
    (next: string[] | null) => {
      field.handleChange(next ?? [])
    },
    [field],
  )

  const handleCreate = useCallback(async () => {
    const query = inputValue.trim()
    if (!query || !onCreate) return
    setCreatePending(true)
    try {
      await onCreate(query)
      setInputValue('')
    } finally {
      setCreatePending(false)
    }
  }, [inputValue, onCreate, field])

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

  const showCreate =
    hasCreate &&
    Boolean(onCreate) &&
    inputValue.trim().length > 0 &&
    filteredByQuery.length === 0

  return (
    <Field data-invalid={hasError ? true : undefined}>
      <FieldLabel>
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
          multiple
          value={value}
          onValueChange={handleValueChange}
          items={items}
          onInputValueChange={(next) => setInputValue(next)}
          filter={() => true}
          filteredItems={filteredByQuery}
          disabled={disabled}
        >
          <div ref={anchorRef} className="w-full">
            <ComboboxChips
              className="no-scrollbar h-8.5 max-h-8.5 min-h-8.5 w-full flex-nowrap items-center gap-1 overflow-x-auto overflow-y-hidden py-0 pr-1 pl-2"
              aria-invalid={hasError}
              aria-label={label}
            >
              {value.map((v) => {
                const opt = options.find((o) => o.value === v)
                return (
                  <ComboboxChip
                    key={v}
                    showRemove={!disabled}
                    className="h-6 max-h-6 shrink-0"
                  >
                    {opt?.label ?? v}
                  </ComboboxChip>
                )
              })}
              <ComboboxChipsInput
                placeholder={!disabled ? placeholder : undefined}
                disabled={disabled}
                className="min-h-0 shrink"
              />
              <ComboboxTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    className="shrink-0 self-center"
                    disabled={disabled}
                  />
                }
              />
            </ComboboxChips>
          </div>
          <ComboboxContent anchor={anchorRef} className="w-(--anchor-width)">
            <ComboboxList>
              <ComboboxCollection>
                {(item: { value: string; label: string }) => (
                  <ComboboxItem key={item.value} value={item.value}>
                    {item.label}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxList>
            <ComboboxEmpty>
              {showCreate ? (
                <div className="p-1">
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={handleCreate}
                    disabled={createPending}
                  >
                    {createButtonLabel(inputValue.trim())}
                  </Button>
                </div>
              ) : (
                <span className="text-muted-foreground text-sm">
                  {placeholder ?? m.form_multiselect_no_results()}
                </span>
              )}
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
