import { describe, expect, it } from 'vitest'
import { prefillReducer } from '@/state/prefillState'

describe('prefillReducer', () => {
  it('sets a mapping for a field', () => {
    const next = prefillReducer(
      {},
      {
        type: 'set_mapping',
        formNodeId: 'form-1',
        fieldKey: 'email',
        source: {
          providerId: 'direct-form-fields',
          sourceId: 'form-A.email',
          label: 'Form A -> Email',
        },
      },
    )

    expect(next['form-1'].email.label).toBe('Form A -> Email')
  })

  it('clears an existing field mapping', () => {
    const current = {
      'form-1': {
        email: {
          providerId: 'direct-form-fields',
          sourceId: 'form-A.email',
          label: 'Form A -> Email',
        },
      },
    }

    const next = prefillReducer(current, {
      type: 'clear_mapping',
      formNodeId: 'form-1',
      fieldKey: 'email',
    })

    expect(next['form-1'].email).toBeUndefined()
  })
})
