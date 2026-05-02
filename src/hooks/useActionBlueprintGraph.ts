import { useQuery } from '@tanstack/react-query'
import { fetchActionBlueprintGraph } from '@/api/graph'

export function useActionBlueprintGraph() {
  return useQuery({
    queryKey: ['action-blueprint-graph'],
    queryFn: fetchActionBlueprintGraph,
  })
}
