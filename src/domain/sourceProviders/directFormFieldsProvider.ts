import type { SourceOption } from '@/types/domain'
import type { SourceProvider } from './types'

export const directFormFieldsProvider: SourceProvider = {
  id: 'direct-form-fields',
  label: 'Direct Dependencies',
  getOptions: ({ directAncestorIds, formsByNodeId }): SourceOption[] => {
    return directAncestorIds.flatMap((ancestorId) => {
      const form = formsByNodeId.get(ancestorId)
      if (!form) {
        return []
      }

      return form.fields.map((field) => ({
        id: `${ancestorId}.${field.key}`,
        label: `${form.name} -> ${field.title}`,
        providerId: 'direct-form-fields',
        formNodeId: ancestorId,
        fieldKey: field.key,
      }))
    })
  },
}
