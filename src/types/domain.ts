export type GraphField = {
  key: string
  title: string
  type: string
  avantosType?: string
  required: boolean
}

export type FormInstance = {
  nodeId: string
  componentId: string
  name: string
  prerequisites: string[]
  fields: GraphField[]
  inputMapping: Record<string, unknown>
}

export type GraphEdge = {
  source: string
  target: string
}

export type ActionBlueprintGraph = {
  id: string
  name: string
  description: string
  forms: FormInstance[]
  edges: GraphEdge[]
}

export type PrefillSourceRef = {
  providerId: string
  sourceId: string
  label: string
}

export type PrefillMapping = {
  targetFieldKey: string
  source: PrefillSourceRef
}

export type PrefillMappingState = Record<string, Record<string, PrefillSourceRef>>

export type SourceOption = {
  id: string
  label: string
  providerId: string
  formNodeId?: string
  fieldKey?: string
}

export type SourceOptionGroup = {
  providerId: string
  providerLabel: string
  options: SourceOption[]
}
