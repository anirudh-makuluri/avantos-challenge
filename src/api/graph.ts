import { env } from '@/config/env'
import type { ActionBlueprintGraph, FormInstance, GraphField } from '@/types/domain'

type RawGraphNode = {
  id: string
  type: string
  data: {
    component_id: string
    name: string
    prerequisites?: string[]
    input_mapping?: Record<string, unknown>
  }
}

type RawGraphForm = {
  id: string
  field_schema?: {
    properties?: Record<
      string,
      {
        type?: string
        title?: string
        avantos_type?: string
      }
    >
    required?: string[]
  }
}

type RawGraphResponse = {
  id: string
  name: string
  description: string
  nodes: RawGraphNode[]
  edges: Array<{ source: string; target: string }>
  forms: RawGraphForm[]
}

const endpoint = '/api/v1/:tenantId/actions/blueprints/:blueprintId/graph'

function mapFields(rawForm?: RawGraphForm): GraphField[] {
  const properties = rawForm?.field_schema?.properties ?? {}
  const required = new Set(rawForm?.field_schema?.required ?? [])

  return Object.entries(properties).map(([key, definition]) => ({
    key,
    title: definition.title ?? key,
    type: definition.type ?? 'unknown',
    avantosType: definition.avantos_type,
    required: required.has(key),
  }))
}

function normalizeGraph(raw: RawGraphResponse): ActionBlueprintGraph {
  const formsById = new Map(raw.forms.map((form) => [form.id, form]))

  const forms: FormInstance[] = raw.nodes
    .filter((node) => node.type === 'form')
    .map((node) => {
      const rawForm = formsById.get(node.data.component_id)

      return {
        nodeId: node.id,
        componentId: node.data.component_id,
        name: node.data.name,
        prerequisites: node.data.prerequisites ?? [],
        fields: mapFields(rawForm),
        inputMapping: node.data.input_mapping ?? {},
      }
    })
    .sort((a, b) => a.name.localeCompare(b.name))

  return {
    id: raw.id,
    name: raw.name,
    description: raw.description,
    forms,
    edges: raw.edges,
  }
}

export async function fetchActionBlueprintGraph(): Promise<ActionBlueprintGraph> {
  const path = endpoint
    .replace(':tenantId', env.tenantId)
    .replace(':blueprintId', env.blueprintId)

  const response = await fetch(`${env.apiBaseUrl}${path}`)

  if (!response.ok) {
    throw new Error(`Failed to fetch graph: ${response.status}`)
  }

  const raw = (await response.json()) as RawGraphResponse
  return normalizeGraph(raw)
}
