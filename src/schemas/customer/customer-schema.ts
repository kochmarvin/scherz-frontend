import { CustomerType } from '#/types/enums/customer-type'
import { z } from 'zod'

export const addressSchema = z.object({
  street: z
    .string('Bitte Straße und Hausnummer eingeben.')
    .trim()
    .min(1, 'Bitte Straße und Hausnummer eingeben.'),
  zip: z
    .string('Bitte die Postleitzahl eingeben.')
    .trim()
    .min(1, 'Bitte die Postleitzahl eingeben.'),
  city: z
    .string('Bitte den Ort eingeben.')
    .trim()
    .min(1, 'Bitte den Ort eingeben.'),
})

export type AddressForm = z.infer<typeof addressSchema>

export const customerContactPersonSchema = z.object({
  salutationId: z.string().trim().optional(),
  name: z
    .string('Bitte den Namen des Ansprechpartners eingeben.')
    .trim()
    .min(1, 'Bitte den Namen des Ansprechpartners eingeben.'),
  email: z
    .string('Bitte eine E-Mail-Adresse angeben.')
    .trim()
    .min(1, 'Bitte eine E-Mail-Adresse angeben.')
    .email(
      'Das ist keine gültige E-Mail-Adresse (z. B. fehlt @ oder die Domain).',
    ),
  phone: z.string().trim().optional(),
  role: z.string().trim().optional(),
})

export type CustomerContactPersonForm = z.infer<
  typeof customerContactPersonSchema
>

export const additionalAddressesSchema = z.object({
  delivery: addressSchema.optional(),
  postal: addressSchema.optional(),
  object: addressSchema.optional(),
})

export type AdditionalAddressesForm = z.infer<typeof additionalAddressesSchema>

export const customerFormSchema = z.object({
  customerNumber: z.string().trim().optional(),
  externalProjectKey: z.string().trim().optional(),
  salutationId: z.string().trim().optional(),
  customerType: z.enum(
    CustomerType,
    'Bitte wählen Sie aus, um welche Art von Kunde es sich handelt.',
  ),
  firstName: z.string().trim().optional(),
  name: z
    .string(
      'Bitte Firmenname oder Nachnamen eingeben – das ist die Hauptbezeichnung in der Liste.',
    )
    .trim()
    .min(
      1,
      'Bitte Firmenname oder Nachnamen eingeben – das ist die Hauptbezeichnung in der Liste.',
    ),
  primaryContactPerson: z.string().trim().optional(),
  email: z
    .string('Bitte die geschäftliche E-Mail-Adresse eingeben.')
    .trim()
    .min(1, 'Bitte die geschäftliche E-Mail-Adresse eingeben.')
    .email(
      'Die E-Mail-Adresse sieht ungültig aus. Kontrollieren Sie @ und Domain (z. B. .at).',
    ),
  phone1: z.string().trim().optional(),
  phone2: z.string().trim().optional(),
  uidNumber: z.string().trim().optional(),
  customerCode: z.string().trim().optional(),
  siteAddress: addressSchema,
  billingSameAsSite: z.boolean(
    'Bitte angeben, ob die Rechnungsadresse der Standortadresse entspricht.',
  ),
  billingAddress: addressSchema.optional(),
  additionalAddresses: additionalAddressesSchema.optional(),
  contactPersons: z.array(customerContactPersonSchema),
})

export type CustomerFormValues = z.infer<typeof customerFormSchema>
