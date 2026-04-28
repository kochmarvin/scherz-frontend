import { FieldGroup, FieldSet } from '#/components/ui/field'
import { Separator } from '#/components/ui/separator'
import { FormSection } from '#/form/form-section'
import { withForm } from '#/hooks/form'
import {
  customerFormSchema,
  type CustomerFormValues,
} from '#/schemas/customer/customer-schema'

export const AddressesForm = withForm({
  defaultValues: {} as CustomerFormValues,
  validators: {
    onBlur: customerFormSchema,
  },
  render: ({ form }) => {
    return (
      <>
        <FieldSet>
          <FieldGroup>
            <FormSection
              title="Adressen"
              description="Standort für Besuche und Lieferungen sowie die Rechnungsadresse für Ihre Buchhaltung – übersichtlich getrennt."
            >
              <FieldSet>
                <FieldGroup className="gap-6">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Standortadresse
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Hauptstandort, Baustelle oder Geschäftsadresse.
                    </p>
                  </div>

                  <form.AppField name="siteAddress.street">
                    {(field) => (
                      <field.FormTextField
                        label="Straße und Hausnummer"
                        placeholder="z. B. Industriestraße 12"
                      />
                    )}
                  </form.AppField>
                  <div className="grid grid-cols-2 gap-5">
                    <form.AppField name="siteAddress.zip">
                      {(field) => (
                        <field.FormTextField
                          label="PLZ"
                          placeholder="1010"
                        />
                      )}
                    </form.AppField>

                    <form.AppField name="siteAddress.city">
                      {(field) => (
                        <field.FormTextField
                          label="Ort"
                          placeholder="Wien"
                        />
                      )}
                    </form.AppField>
                  </div>

                  <Separator />

                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Rechnungsadresse
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Falls abweichend vom Standort – z. B. Buchhaltung oder
                      Holding.
                    </p>
                  </div>

                  <form.AppField name="billingAddress.street">
                    {(field) => (
                      <field.FormTextField
                        label="Straße und Hausnummer"
                        placeholder="Wie auf der Rechnung ausgewiesen"
                      />
                    )}
                  </form.AppField>
                  <div className="grid grid-cols-2 gap-5">
                    <form.AppField name="billingAddress.zip">
                      {(field) => (
                        <field.FormTextField
                          label="PLZ"
                          placeholder="1010"
                        />
                      )}
                    </form.AppField>

                    <form.AppField name="billingAddress.city">
                      {(field) => (
                        <field.FormTextField label="Ort" placeholder="Wien" />
                      )}
                    </form.AppField>
                  </div>
                </FieldGroup>
              </FieldSet>
            </FormSection>

            <Separator />

            <FormSection
              title="Weitere Adressen"
              description="Optional: Lieferung, Postfach, Objekt – wenn Sie mehrere Anlaufstellen pflegen möchten."
            >
              <FieldSet>
                <FieldGroup className="gap-6">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Lieferadresse
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Wenn Waren an eine andere Adresse geliefert werden sollen.
                    </p>
                  </div>

                  <form.AppField name="additionalAddresses.delivery.street">
                    {(field) => (
                      <field.FormTextField
                        label="Straße und Hausnummer"
                        placeholder="Lieferadresse"
                      />
                    )}
                  </form.AppField>
                  <div className="grid grid-cols-2 gap-5">
                    <form.AppField name="additionalAddresses.delivery.zip">
                      {(field) => (
                        <field.FormTextField
                          label="PLZ"
                          placeholder="PLZ"
                        />
                      )}
                    </form.AppField>

                    <form.AppField name="additionalAddresses.delivery.city">
                      {(field) => (
                        <field.FormTextField label="Ort" placeholder="Ort" />
                      )}
                    </form.AppField>
                  </div>

                  <Separator />

                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Postfachadresse
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Nur Postfach – ohne Straße, falls bei Ihnen relevant.
                    </p>
                  </div>

                  <form.AppField name="additionalAddresses.postal.street">
                    {(field) => (
                      <field.FormTextField
                        label="Postfach / Straße"
                        placeholder="z. B. Postfach 5 oder Poststraße 1"
                      />
                    )}
                  </form.AppField>
                  <div className="grid grid-cols-2 gap-5">
                    <form.AppField name="additionalAddresses.postal.zip">
                      {(field) => (
                        <field.FormTextField
                          label="PLZ"
                          placeholder="PLZ"
                        />
                      )}
                    </form.AppField>

                    <form.AppField name="additionalAddresses.postal.city">
                      {(field) => (
                        <field.FormTextField label="Ort" placeholder="Ort" />
                      )}
                    </form.AppField>
                  </div>

                  <Separator />

                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Objektadresse
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Konkretes Bauobjekt oder Nebenstandort.
                    </p>
                  </div>

                  <form.AppField name="additionalAddresses.object.street">
                    {(field) => (
                      <field.FormTextField
                        label="Straße und Hausnummer"
                        placeholder="Objekt / Baustelle"
                      />
                    )}
                  </form.AppField>
                  <div className="grid grid-cols-2 gap-5">
                    <form.AppField name="additionalAddresses.object.zip">
                      {(field) => (
                        <field.FormTextField
                          label="PLZ"
                          placeholder="PLZ"
                        />
                      )}
                    </form.AppField>

                    <form.AppField name="additionalAddresses.object.city">
                      {(field) => (
                        <field.FormTextField label="Ort" placeholder="Ort" />
                      )}
                    </form.AppField>
                  </div>
                </FieldGroup>
              </FieldSet>
            </FormSection>
          </FieldGroup>
        </FieldSet>
      </>
    )
  },
})
