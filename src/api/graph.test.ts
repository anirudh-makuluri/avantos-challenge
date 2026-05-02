import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchActionBlueprintGraph } from '@/api/graph'

describe('fetchActionBlueprintGraph', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('fetches and normalizes graph data from the mock endpoint', async () => {
    const rawGraph = {
      id: 'graph-1',
      name: 'Demo Graph',
      description: 'Demo description',
      nodes: [
        {
          id: 'node-b',
          type: 'form',
          data: {
            component_id: 'form-b',
            name: 'Form B',
            prerequisites: ['node-a'],
            input_mapping: { email: 'node-a.email' },
          },
        },
        {
          id: 'node-a',
          type: 'form',
          data: {
            component_id: 'form-a',
            name: 'Form A',
          },
        },
        {
          id: 'node-ignore',
          type: 'not-form',
          data: {
            component_id: 'ignore',
            name: 'Ignore me',
          },
        },
      ],
      edges: [{ source: 'node-a', target: 'node-b' }],
      forms: [
        {
          id: 'form-a',
          field_schema: {
            properties: {
              email: { type: 'string', title: 'Email' },
            },
            required: ['email'],
          },
        },
        {
          id: 'form-b',
          field_schema: {
            properties: {
              note: { type: 'string', title: 'Note', avantos_type: 'textarea' },
            },
          },
        },
      ],
    }

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => rawGraph,
    } as Response)

    const result = await fetchActionBlueprintGraph()

    expect(fetchMock).toHaveBeenCalledWith(
      'http://localhost:3000/api/v1/demo-tenant/actions/blueprints/demo-blueprint/graph',
    )
    expect(result.name).toBe('Demo Graph')
    expect(result.forms.map((form) => form.name)).toEqual(['Form A', 'Form B'])
    expect(result.forms[0].fields).toEqual([
      {
        key: 'email',
        title: 'Email',
        type: 'string',
        avantosType: undefined,
        required: true,
      },
    ])
    expect(result.forms[1].fields[0].avantosType).toBe('textarea')
    expect(result.forms[1].prerequisites).toEqual(['node-a'])
    expect(result.edges).toEqual([{ source: 'node-a', target: 'node-b' }])
  })

  it('throws when the API response is not ok', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
    } as Response)

    await expect(fetchActionBlueprintGraph()).rejects.toThrow('Failed to fetch graph: 500')
  })
})
