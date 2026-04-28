import { useMemo } from 'react'

import { Button } from '#/components/ui/button'
import { FieldGroup, FieldSet } from '#/components/ui/field'
import { useAppForm } from '#/hooks/form'
import {
  customerContactPersonSchema,
  type CustomerContactPersonForm,
} from '#/schemas/customer/customer-schema'

function plainContactPerson(
  v?: CustomerContactPersonForm,
): CustomerContactPersonForm {
  return {
    salutationId: v?.salutationId ?? '',
    name: v?.name ?? '',
    email: v?.email ?? '',
    phone: v?.phone ?? '',
    role: v?.role ?? '',
  }
}

export function CustomerContactForm({
  initialValues,
  setOpen,
  onSave,
}: {
  initialValues?: CustomerContactPersonForm
  setOpen: (open: boolean) => void
  onSave?: (values: CustomerContactPersonForm) => void
}) {
  const defaultValues = useMemo(
    () => plainContactPerson(initialValues),
    [initialValues],
  )

  const form = useAppForm({
    defaultValues,
    validators: {
      onBlur: customerContactPersonSchema,
    },
    onSubmit: ({ value }) => {
      onSave?.(value)
      setOpen(false)
    },
  })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
    >
      <form.AppForm>
        <FieldSet>
          <FieldGroup >
            <div className="grid grid-cols-2 gap-5">
              <form.AppField name="salutationId">
                {(field) => (
                  <field.FormSelectField
                    label="Anrede"
                    placeholder="Anrede wählen"
                    allowDeselect
                    options={[
                      { value: 'MR', label: 'Herr' },
                      { value: 'MRS', label: 'Frau' },
                      { value: 'OTHER', label: 'Divers / keine Angabe' },
                    ]}
                  />
                )}
              </form.AppField>
            </div>

            <form.AppField name="name">
              {(field) => (
                <field.FormTextField
                  label="Name"
                  placeholder="Vor- und Nachname oder Anzeigename"
                  required
                />
              )}
            </form.AppField>

            <div className="grid grid-cols-2 gap-5">
              <form.AppField name="email">
                {(field) => (
                  <field.FormTextField
                    label="E-Mail"
                    type="email"
                    placeholder="name@beispiel.at"
                    required
                  />
                )}
              </form.AppField>

              <form.AppField name="phone">
                {(field) => (
                  <field.FormTextField
                    label="Telefon"
                    type="tel"
                    placeholder="+43 … (direkt erreichbar)"
                  />
                )}
              </form.AppField>
            </div>

            <form.AppField name="role">
              {(field) => (
                <field.FormTextField
                  label="Rolle / Funktion"
                  placeholder="z. B. Projektleitung, Einkauf, Buchhaltung"
                />
              )}
            </form.AppField>
            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Abbrechen
              </Button>
              <form.FormSubmitButton label="Kontakt übernehmen" />
            </div>
          </FieldGroup>
        </FieldSet>
      </form.AppForm>
    </form>
  )
}
