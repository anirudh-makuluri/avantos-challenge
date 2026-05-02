import type { PrefillMappingState, PrefillSourceRef } from '@/types/domain'

export type PrefillAction =
  | {
      type: 'set_mapping'
      formNodeId: string
      fieldKey: string
      source: PrefillSourceRef
    }
  | {
      type: 'clear_mapping'
      formNodeId: string
      fieldKey: string
    }

export function prefillReducer(
  state: PrefillMappingState,
  action: PrefillAction,
): PrefillMappingState {
  if (action.type === 'set_mapping') {
    return {
      ...state,
      [action.formNodeId]: {
        ...(state[action.formNodeId] ?? {}),
        [action.fieldKey]: action.source,
      },
    }
  }

  const formMappings = state[action.formNodeId]
  if (!formMappings || !(action.fieldKey in formMappings)) {
    return state
  }

  const remaining = { ...formMappings }
  delete remaining[action.fieldKey]

  return {
    ...state,
    [action.formNodeId]: remaining,
  }
}
