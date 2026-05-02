import { describe, expect, it } from 'vitest'
import { buildSourceOptionGroups } from '@/domain/sourceProviders'
import { directFormFieldsProvider } from '@/domain/sourceProviders/directFormFieldsProvider'
import { globalDataProvider } from '@/domain/sourceProviders/globalDataProvider'
import { transitiveFormFieldsProvider } from '@/domain/sourceProviders/transitiveFormFieldsProvider'
import type { ActionBlueprintGraph } from '@/types/domain'

const graph: ActionBlueprintGraph = {
  id: 'g1',
  name: 'Test Graph',
  description: 'test',
  edges: [],
  forms: [
    {
      nodeId: 'form-a',
      componentId: 'f1',
      name: 'Form A',
      prerequisites: [],
      inputMapping: {},
      fields: [
        { key: 'email', title: 'Email', type: 'string', required: true },
        { key: 'name', title: 'Name', type: 'string', required: false },
      ],
    },
    {
      nodeId: 'form-b',
      componentId: 'f2',
      name: 'Form B',
      prerequisites: ['form-a'],
      inputMapping: {},
      fields: [{ key: 'id', title: 'ID', type: 'string', required: true }],
    },
  ],
}

describe('source providers', () => {
  it('builds groups from provider registry', () => {
    const formsByNodeId = new Map(graph.forms.map((f) => [f.nodeId, f]))

    const groups = buildSourceOptionGroups(
      [directFormFieldsProvider, transitiveFormFieldsProvider, globalDataProvider],
      {
        graph,
        targetForm: graph.forms[1],
        directAncestorIds: ['form-a'],
        transitiveAncestorIds: ['form-a'],
        formsByNodeId,
      },
    )

    expect(groups.map((g) => g.providerId)).toEqual(['direct-form-fields', 'global-data'])
    expect(groups[0].options.length).toBe(2)
  })
})
