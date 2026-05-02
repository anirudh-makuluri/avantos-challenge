import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { PrefillPanel } from '@/components/prefill/PrefillPanel'
import { directFormFieldsProvider } from '@/domain/sourceProviders/directFormFieldsProvider'
import { globalDataProvider } from '@/domain/sourceProviders/globalDataProvider'
import type { ActionBlueprintGraph } from '@/types/domain'

const graph: ActionBlueprintGraph = {
  id: 'g1',
  name: 'Graph',
  description: '',
  edges: [{ source: 'form-a', target: 'form-b' }],
  forms: [
    {
      nodeId: 'form-a',
      componentId: 'a',
      name: 'Form A',
      prerequisites: [],
      inputMapping: {},
      fields: [{ key: 'email', title: 'Email', type: 'string', required: true }],
    },
    {
      nodeId: 'form-b',
      componentId: 'b',
      name: 'Form B',
      prerequisites: ['form-a'],
      inputMapping: {},
      fields: [{ key: 'target', title: 'Target', type: 'string', required: false }],
    },
  ],
}

describe('PrefillPanel', () => {
  it('can set and clear mapping actions', () => {
    const onSetMapping = vi.fn()
    const onClearMapping = vi.fn()

    render(
      <PrefillPanel
        graph={graph}
        targetForm={graph.forms[1]}
        providers={[directFormFieldsProvider, globalDataProvider]}
        mappings={{
          target: {
            providerId: 'direct-form-fields',
            sourceId: 'form-a.email',
            label: 'Form A -> Email',
          },
        }}
        onSetMapping={onSetMapping}
        onClearMapping={onClearMapping}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Change' }))
    fireEvent.click(screen.getByRole('button', { name: /Form A -> Email/i }))

    expect(onSetMapping).toHaveBeenCalledWith(
      'target',
      expect.objectContaining({ providerId: 'direct-form-fields' }),
    )

    fireEvent.click(screen.getByRole('button', { name: 'Clear target' }))
    expect(onClearMapping).toHaveBeenCalledWith('target')
  })
})
