import type { SourceOption } from '@/types/domain'
import type { SourceProvider } from './types'

export const transitiveFormFieldsProvider: SourceProvider = {
  id: 'transitive-form-fields',
  label: 'Transitive Dependencies',
  getOptions: ({ directAncestorIds, transitiveAncestorIds, formsByNodeId }): SourceOption[] => {
    const directSet = new Set(directAncestorIds)

    return transitiveAncestorIds
      .filter((ancestorId) => !directSet.has(ancestorId))
      .flatMap((ancestorId) => {
        const form = formsByNodeId.get(ancestorId)
        if (!form) {
          return []
        }

        return form.fields.map((field) => ({
          id: `${ancestorId}.${field.key}`,
          label: `${form.name} -> ${field.title}`,
          providerId: 'transitive-form-fields',
          formNodeId: ancestorId,
          fieldKey: field.key,
        }))
      })
  },
}
