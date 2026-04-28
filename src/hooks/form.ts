import { createFormHook } from '@tanstack/react-form'

import { fieldContext, formContext } from './form-context'
import {
  FormComboboxField,
  FormDateField,
  FormTextField,
  FormTimeField,
  FormTextareaField,
  FormNumberField,
  FormSelectField,
  FormMultiSelectField,
  FormSubmitButton,
} from '#/form'

export const { useAppForm, withForm, useTypedAppFormContext } = createFormHook({
  fieldComponents: {
    FormComboboxField,
    FormDateField,
    FormTextField,
    FormTimeField,
    FormTextareaField,
    FormNumberField,
    FormSelectField,
    FormMultiSelectField,
  },
  formComponents: {
    FormSubmitButton,
  },
  fieldContext,
  formContext,
})
