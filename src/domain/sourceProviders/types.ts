import type { ActionBlueprintGraph, FormInstance, SourceOption } from '@/types/domain'

export type SourceProviderContext = {
  graph: ActionBlueprintGraph
  targetForm: FormInstance
  directAncestorIds: string[]
  transitiveAncestorIds: string[]
  formsByNodeId: Map<string, FormInstance>
}

export type SourceProvider = {
  id: string
  label: string
  getOptions: (context: SourceProviderContext) => SourceOption[]
}
