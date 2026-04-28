import type { CustomerFormValues } from '#/schemas/customer/customer-schema'
import type { BaseEntity } from './base'

export type Customer = BaseEntity & CustomerFormValues
