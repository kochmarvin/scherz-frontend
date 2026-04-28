import * as React from 'react'
import { useStore } from '@tanstack/react-form'

import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from '#/components/ui/field'
import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import { Calendar } from '#/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '#/components/ui/popover'
import { useFieldContext } from '#/hooks/form-context'
import { getLocale } from '#/paraglide/runtime'

function getActiveBcp47() {
  const locale = getLocale()
  return locale === 'de' ? 'de-AT' : 'en-US'
}

function sanitizeDateString(value: string): string {
  // Normalize de-AT output like "3. Aug. 2026" -> "3 Aug 2026"
  return value.replace(/[.,]/g, '').replace(/\s+/g, ' ').trim()
}

function formatActiveDate(value: Date): string {
  return sanitizeDateString(
    new Intl.DateTimeFormat(getActiveBcp47(), {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(value),
  )
}

function formatActiveDateTime(value: Date): string {
  return sanitizeDateString(
    new Intl.DateTimeFormat(getActiveBcp47(), {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(value),
  )
}

function dateToTimeString(date: Date): string {
  const hours = date.getHours()
  const minutes = date.getMinutes()
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
}

function applyTimeToDate(date: Date, timeString: string): Date {
  const [hours = 0, minutes = 0] = timeString.split(':').map(Number)
  const next = new Date(date)
  next.setHours(hours, minutes, 0, 0)
  return next
}

export interface FormDateFieldProps {
  label: string
  placeholder?: string
  /** "date" = date only, "datetime" = date + time picker */
  type?: 'date' | 'datetime'
  required?: boolean
  minDate?: Date
  disabled?: boolean
}

export function FormDateField({
  label,
  placeholder,
  type = 'date',
  required = false,
  minDate,
  disabled = false,
}: FormDateFieldProps) {
  const field = useFieldContext<Date | null | undefined>()
  const errors = useStore(field.store, (state) => state.meta.errors)
  const hasError = field.state.meta.isTouched && errors.length > 0

  const [open, setOpen] = React.useState(false)

  const value = field.state.value ?? null
  const timeString = value ? dateToTimeString(value) : '00:00'

  const displayText =
    type === 'datetime' && value
      ? formatActiveDateTime(value)
      : value
        ? formatActiveDate(value)
        : null

  const handleDateSelect = (date: Date | undefined) => {
    if (type === 'datetime') {
      const base = date ?? value ?? new Date()
      const next = value
        ? applyTimeToDate(base, dateToTimeString(value))
        : applyTimeToDate(base, '00:00')
      field.handleChange(next)
      field.validate('blur')
    } else {
      // Normalize to noon local so the calendar day is preserved when serialized to ISO (avoids "one day behind" in UTC)
      const next =
        date == null
          ? null
          : new Date(
              date.getFullYear(),
              date.getMonth(),
              date.getDate(),
              12,
              0,
              0,
              0,
            )
      field.handleChange(next)
      field.validate('blur')
      setOpen(false)
    }
  }

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = e.target.value
    const base = value ?? new Date()
    const next = applyTimeToDate(base, nextTime)
    field.handleChange(next)
    field.validate('blur')
  }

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
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            render={
              <Button
                type="button"
                variant="outline"
                className="w-full justify-start font-normal"
                id={field.name}
                disabled={disabled}
                aria-invalid={hasError}
              >
                {displayText ?? (
                  <span className="text-muted-foreground">{placeholder}</span>
                )}
              </Button>
            }
          />
          <PopoverContent className="w-auto overflow-hidden p-0" align="start">
            <Calendar
              mode="single"
              selected={value ?? undefined}
              defaultMonth={value ?? undefined}
              startMonth={new Date(1900, 0)}
              endMonth={new Date(2100, 0)}
              captionLayout="dropdown"
              disabled={minDate ? [{ before: minDate }] : undefined}
              onSelect={handleDateSelect}
              className={type === 'datetime' ? 'pb-0' : ''}
            />
            {type === 'datetime' && (
              <div className="px-2 pb-2">
                <Input
                  type="time"
                  value={timeString}
                  onChange={handleTimeChange}
                  disabled={disabled}
                  className="bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                />
              </div>
            )}
          </PopoverContent>
        </Popover>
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
