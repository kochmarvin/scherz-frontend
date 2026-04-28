import { PageHeader } from '#/components/PageHeader'
import { Button } from '#/components/ui/button'
import { FieldGroup, FieldSet } from '#/components/ui/field'
import { ResponsiveTabs } from '#/components/ui/tabs'
import { useAppForm } from '#/hooks/form'
import {
  customerFormSchema,
  type CustomerFormValues,
} from '#/schemas/customer/customer-schema'
import { Link } from '@tanstack/react-router'
import { AddressesForm } from './addresses-form'
import { ContactsForm } from './contacts-form'
import { CoreDataForm } from './core-data-form'

export function CustomerForm({
  initialValues,
}: {
  initialValues?: CustomerFormValues
}) {
  const form = useAppForm({
    defaultValues: {
      ...initialValues,
      contactPersons: initialValues?.contactPersons || [],
    } as CustomerFormValues,
    validators: {
      onBlur: customerFormSchema,
    },
    onSubmit: (values) => {
      console.log(values)
    },
  })

  const tabs = [
    {
      name: 'Stammdaten',
      value: 'core-data',
      content: <CoreDataForm form={form} />,
    },
    {
      name: 'Adressen',
      value: 'addresses',
      content: <AddressesForm form={form} />,
    },
    {
      name: 'Kontakte',
      value: 'contacts',
      content: <ContactsForm form={form} />,
    },
  ]

  return (
    <>
      <PageHeader
        header="Kunde"
        description="Erfassen Sie Stammdaten, Adressen und Ansprechpartner – alles an einem Ort für Ihre Übersicht im Vertrieb und in der Verwaltung."
      />

      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
      >
        <form.AppForm>
          <FieldSet>
            <FieldGroup>
              <ResponsiveTabs tabs={tabs} />

              <div className="flex flex-wrap justify-end gap-2 border-t border-border pt-6">
                <Link to="/app/customers">
                  <Button type="button" variant="outline">
                    Zurück zur Übersicht
                  </Button>
                </Link>
                <form.FormSubmitButton label="Kunden speichern" />
              </div>
            </FieldGroup>
          </FieldSet>
        </form.AppForm>
      </form>
    </>
  )
}
