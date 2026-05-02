import { describe, expect, it } from 'vitest'
import { getDirectAncestors, getTransitiveAncestors } from '@/domain/graphTraversal'

const edges = [
  { source: 'A', target: 'B' },
  { source: 'A', target: 'C' },
  { source: 'B', target: 'D' },
  { source: 'C', target: 'E' },
  { source: 'E', target: 'F' },
]

describe('graph traversal', () => {
  it('returns only direct ancestors for a target', () => {
    expect(getDirectAncestors('D', edges)).toEqual(['B'])
  })

  it('returns all transitive ancestors for a target', () => {
    const ancestors = getTransitiveAncestors('F', edges)
    expect(new Set(ancestors)).toEqual(new Set(['E', 'C', 'A']))
  })

  it('returns empty array when form has no dependencies', () => {
    expect(getTransitiveAncestors('A', edges)).toEqual([])
  })
})
