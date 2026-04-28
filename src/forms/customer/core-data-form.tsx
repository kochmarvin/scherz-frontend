import { FieldGroup, FieldSet } from '#/components/ui/field'
import { FormSection } from '#/form/form-section'
import { withForm } from '#/hooks/form'
import {
  customerFormSchema,
  type CustomerFormValues,
} from '#/schemas/customer/customer-schema'
import { CustomerType } from '#/types/enums/customer-type'

const customerTypeOptions = [
  { value: CustomerType.COMPANY, label: 'Unternehmen / Firma' },
  { value: CustomerType.PRIVATE_PERSON, label: 'Privatperson' },
  { value: CustomerType.FAMILY, label: 'Familie / Privatgemeinschaft' },
  { value: CustomerType.DEVELOPER, label: 'Bauträger / Projektentwickler' },
  { value: CustomerType.PUBLIC_CLIENT, label: 'Öffentlicher Auftraggeber' },
  { value: CustomerType.OTHER, label: 'Sonstiges' },
]

export const CoreDataForm = withForm({
  defaultValues: {} as CustomerFormValues,
  validators: {
    onBlur: customerFormSchema,
  },
  render: ({ form }) => {
    return (
      <FormSection
        title="Stammdaten"
        description="Name, Erreichbarkeit und steuerliche Kennzeichen – die Basis für Angebote, Aufträge und die Zuordnung in Ihrem System."
      >
        <FieldSet>
          <FieldGroup className="gap-6">
            <div className="grid grid-cols-2 gap-5">
              <form.AppField name="customerType">
                {(field) => (
                  <field.FormSelectField
                    label="Kundenart"
                    placeholder="Art auswählen"
                    options={customerTypeOptions}
                    required
                  />
                )}
              </form.AppField>
            </div>

            <form.AppField name="customerNumber">
              {(field) => (
                <field.FormTextField
                  label="Kundennummer"
                  placeholder="z. B. 10042 (interne Nummer)"
                />
              )}
            </form.AppField>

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

            <div className="grid grid-cols-2 gap-5">
              <form.AppField name="firstName">
                {(field) => (
                  <field.FormTextField
                    label="Vorname"
                    placeholder="bei Privatperson oder Ansprechpartner"
                  />
                )}
              </form.AppField>

              <form.AppField name="name">
                {(field) => (
                  <field.FormTextField
                    label="Firmenname oder Nachname"
                    placeholder="z. B. Scherz GmbH oder Muster"
                    required
                  />
                )}
              </form.AppField>
            </div>

            <form.AppField name="email">
              {(field) => (
                <field.FormTextField
                  label="E-Mail"
                  type="email"
                  placeholder="kontakt@beispiel.at"
                  required
                />
              )}
            </form.AppField>

            <div className="grid grid-cols-2 gap-5">
              <form.AppField name="phone1">
                {(field) => (
                  <field.FormTextField
                    label="Telefon (Hauptnummer)"
                    type="tel"
                    placeholder="+43 1 234 56 78"
                  />
                )}
              </form.AppField>

              <form.AppField name="phone2">
                {(field) => (
                  <field.FormTextField
                    label="Telefon (zusätzlich)"
                    type="tel"
                    placeholder="Optional, z. B. Mobilnummer"
                  />
                )}
              </form.AppField>
            </div>

            <form.AppField name="uidNumber">
              {(field) => (
                <field.FormTextField
                  label="UID-Nummer"
                  placeholder="ATU12345678 – für Rechnungen und Auswertungen"
                />
              )}
            </form.AppField>
          </FieldGroup>
        </FieldSet>
      </FormSection>
    )
  },
})
