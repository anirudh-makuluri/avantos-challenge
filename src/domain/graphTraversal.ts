import type { GraphEdge } from '@/types/domain'

function buildParentsMap(edges: GraphEdge[]): Map<string, string[]> {
  const map = new Map<string, string[]>()

  for (const edge of edges) {
    const existing = map.get(edge.target) ?? []
    existing.push(edge.source)
    map.set(edge.target, existing)
  }

  return map
}

export function getDirectAncestors(formNodeId: string, edges: GraphEdge[]): string[] {
  const parents = buildParentsMap(edges).get(formNodeId) ?? []
  return [...new Set(parents)]
}

export function getTransitiveAncestors(formNodeId: string, edges: GraphEdge[]): string[] {
  const parentsMap = buildParentsMap(edges)
  const visited = new Set<string>()
  const stack = [...(parentsMap.get(formNodeId) ?? [])]

  while (stack.length > 0) {
    const current = stack.pop()
    if (!current || visited.has(current)) {
      continue
    }

    visited.add(current)

    const parents = parentsMap.get(current) ?? []
    for (const parent of parents) {
      if (!visited.has(parent)) {
        stack.push(parent)
      }
    }
  }

  return [...visited]
}
