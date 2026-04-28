import { useCallback, useRef, useState } from 'react'
import { Button } from '#/components/ui/button'
import { FieldGroup, FieldSet } from '#/components/ui/field'
import { FormDialog, type FormDialogHandle } from '#/form/form-dialog'
import { FormSection } from '#/form/form-section'
import { withForm } from '#/hooks/form'
import {
  customerFormSchema,
  type CustomerContactPersonForm,
  type CustomerFormValues,
} from '#/schemas/customer/customer-schema'
import {
  FileTextIcon,
  MailIcon,
  PencilIcon,
  PhoneIcon,
  PlusCircleIcon,
  Trash2Icon,
  UserCircleIcon,
  UsersIcon,
} from 'lucide-react'
import { CustomerContactForm } from './customer-contact-form'

function formatContactTitle(contact: CustomerContactPersonForm): string {
  const name = contact.name?.trim()
  return name && name.length > 0 ? name : '—'
}

interface ContactCardProps {
  contact: CustomerContactPersonForm
  index: number
  onEdit: (index: number) => void
  onDelete: (index: number) => void
}

function ContactCard({ contact, index, onEdit, onDelete }: ContactCardProps) {
  const title = formatContactTitle(contact)
  const email = typeof contact.email === 'string' ? contact.email.trim() : ''
  const phone = contact.phone?.trim()
  const role = contact.role?.trim()

  return (
    <div className="rounded-lg border border-border bg-card px-4 py-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <UserCircleIcon className="size-5" aria-hidden />
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            <p className="font-medium text-foreground">{title}</p>
            {email ? (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MailIcon className="size-4 shrink-0" aria-hidden />
                <a
                  href={`mailto:${email}`}
                  className="truncate hover:underline"
                >
                  {email}
                </a>
              </div>
            ) : null}
            {phone ? (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <PhoneIcon className="size-4 shrink-0" aria-hidden />
                <a href={`tel:${phone}`} className="truncate hover:underline">
                  {phone}
                </a>
              </div>
            ) : null}
            {role ? (
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <FileTextIcon className="mt-0.5 size-4 shrink-0" aria-hidden />
                <span className="line-clamp-2">{role}</span>
              </div>
            ) : null}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-0.5">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Ansprechpartner bearbeiten"
            onClick={() => onEdit(index)}
          >
            <PencilIcon data-icon="inline-start" />
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="icon-sm"
            aria-label="Ansprechpartner entfernen"
            onClick={() => onDelete(index)}
          >
            <Trash2Icon data-icon="inline-start" />
          </Button>
        </div>
      </div>
    </div>
  )
}

export const ContactsForm = withForm({
  defaultValues: {} as CustomerFormValues,
  validators: {
    onBlur: customerFormSchema,
  },
  render: ({ form }) => {
    const contactDialogRef =
      useRef<FormDialogHandle<CustomerContactPersonForm>>(null)
    const [editingIndex, setEditingIndex] = useState<number | null>(null)

    const getContacts = useCallback(() => {
      return form.state.values.contactPersons ?? []
    }, [form])

    const handleAdd = useCallback(() => {
      setEditingIndex(null)
      contactDialogRef.current?.open()
    }, [])

    const handleSave = useCallback(
      (value: CustomerContactPersonForm) => {
        const current = getContacts()
        if (editingIndex !== null) {
          const next = [...current]
          next[editingIndex] = value
          form.setFieldValue('contactPersons', next)
        } else {
          form.setFieldValue('contactPersons', [...current, value])
        }
        setEditingIndex(null)
      },
      [editingIndex, form, getContacts],
    )

    const handleEditAt = useCallback(
      (index: number) => {
        const list = getContacts()
        setEditingIndex(index)
        contactDialogRef.current?.open(list[index])
      },
      [getContacts],
    )

    const handleDeleteAt = useCallback(
      (index: number) => {
        const list = getContacts()
        form.setFieldValue(
          'contactPersons',
          list.filter((_, i) => i !== index),
        )
      },
      [form, getContacts],
    )

    const dialogTitle =
      editingIndex !== null
        ? 'Ansprechpartner bearbeiten'
        : 'Neuer Ansprechpartner'

    return (
      <>
        <FormDialog<CustomerContactPersonForm>
          ref={contactDialogRef}
          form={CustomerContactForm}
          title={dialogTitle}
          description="Erfassen Sie Personen, die Sie zu diesem Kunden kontaktieren – getrennt von der Haupt-E-Mail im Stammdaten-Tab."
          onSave={handleSave}
        />
        <FormSection
          title="Ansprechpartner & Kontakte"
          description="Hier listen Sie alle relevanten Personen – ideal für Vertrieb, Projektabwicklung und Nachverfolgung."
          orientation="vertical"
        >
          <FieldSet>
            <FieldGroup>
              <div className="flex justify-end">
                <Button type="button" onClick={handleAdd} className="w-fit">
                  <PlusCircleIcon data-icon="inline-start" />
                  Ansprechpartner hinzufügen
                </Button>
              </div>
              <div className="grid grid-cols-4 gap-5">
                <form.Subscribe
                  selector={(state) => state.values.contactPersons}
                >
                  {(contactPersons) => {
                    const list = contactPersons ?? []
                    if (list.length === 0) {
                      return (
                        <div
                          className="col-span-4 flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border bg-muted/30 px-6 py-14 text-center"
                          data-slot="contacts-empty"
                        >
                          <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                            <UsersIcon className="size-6" aria-hidden />
                          </div>
                          <div className="max-w-sm space-y-1">
                            <p className="font-medium text-foreground">
                              Noch keine weiteren Kontakte
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Erfassen Sie z. B. Bauherren, Projektleiter oder
                              Buchhaltung – mit einem Klick auf
                              „Ansprechpartner hinzufügen“.
                            </p>
                          </div>
                        </div>
                      )
                    }
                    return list.map((contact, index) => (
                      <ContactCard
                        key={index}
                        contact={contact}
                        index={index}
                        onEdit={handleEditAt}
                        onDelete={handleDeleteAt}
                      />
                    ))
                  }}
                </form.Subscribe>
              </div>
            </FieldGroup>
          </FieldSet>
        </FormSection>
      </>
    )
  },
})
