import { useMemo, useState } from 'react'
import { getDirectAncestors, getTransitiveAncestors } from '@/domain/graphTraversal'
import { buildSourceOptionGroups, type SourceProvider } from '@/domain/sourceProviders'
import type {
  ActionBlueprintGraph,
  FormInstance,
  PrefillSourceRef,
  SourceOption,
} from '@/types/domain'
import { SourcePickerDialog } from './SourcePickerDialog'

type Props = {
  graph: ActionBlueprintGraph
  targetForm: FormInstance
  providers: SourceProvider[]
  mappings: Record<string, PrefillSourceRef>
  onSetMapping: (fieldKey: string, source: PrefillSourceRef) => void
  onClearMapping: (fieldKey: string) => void
}

export function PrefillPanel({
  graph,
  targetForm,
  providers,
  mappings,
  onSetMapping,
  onClearMapping,
}: Props) {
  const [activeFieldKey, setActiveFieldKey] = useState<string | null>(null)

  const formsByNodeId = useMemo(
    () => new Map(graph.forms.map((form) => [form.nodeId, form])),
    [graph.forms],
  )

  const directAncestors = useMemo(
    () => getDirectAncestors(targetForm.nodeId, graph.edges),
    [targetForm.nodeId, graph.edges],
  )

  const transitiveAncestors = useMemo(
    () => getTransitiveAncestors(targetForm.nodeId, graph.edges),
    [targetForm.nodeId, graph.edges],
  )
  const indirectTransitiveCount = useMemo(() => {
    const directSet = new Set(directAncestors)
    return transitiveAncestors.filter((ancestorId) => !directSet.has(ancestorId)).length
  }, [directAncestors, transitiveAncestors])

  const optionGroups = useMemo(
    () =>
      buildSourceOptionGroups(providers, {
        graph,
        targetForm,
        directAncestorIds: directAncestors,
        transitiveAncestorIds: transitiveAncestors,
        formsByNodeId,
      }),
    [providers, graph, targetForm, directAncestors, transitiveAncestors, formsByNodeId],
  )

  const activeField =
    activeFieldKey == null
      ? null
      : targetForm.fields.find((field) => field.key === activeFieldKey) ?? null
  const configuredCount = targetForm.fields.filter((field) => mappings[field.key]).length

  function handleSelectSource(option: SourceOption) {
    if (!activeField) {
      return
    }

    onSetMapping(activeField.key, {
      providerId: option.providerId,
      sourceId: option.id,
      label: option.label,
    })

    setActiveFieldKey(null)
  }

  return (
    <section className="rounded-md border bg-zinc-50 p-3">
      <header className="mb-3">
        <h2 className="text-base font-semibold text-zinc-800">Prefill</h2>
        <div className="text-xs text-zinc-500">Prefill fields for this form</div>
        <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-zinc-500">
          <span className="rounded-full border bg-white px-2 py-0.5">
            Configured {configuredCount}/{targetForm.fields.length}
          </span>
          <span className="rounded-full border bg-white px-2 py-0.5">
            Direct {directAncestors.length}
          </span>
          <span className="rounded-full border bg-white px-2 py-0.5">
            Transitive {indirectTransitiveCount}
          </span>
        </div>
      </header>

      <ul className="space-y-2">
        {targetForm.fields.map((field) => {
          const mapping = mappings[field.key]

          return (
            <li
              key={field.key}
              className={`rounded-md border px-3 py-2 ${
                mapping ? 'border-zinc-300 bg-zinc-200/60' : 'border-zinc-300 bg-zinc-100'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-xs text-zinc-700">{field.key}</div>
                  <div className="text-xs text-zinc-500">{field.title}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveFieldKey(field.key)}
                    className="rounded-md border bg-white px-2 py-1 text-xs hover:bg-zinc-100"
                  >
                    {mapping ? 'Change' : 'Set Prefill'}
                  </button>
                  {mapping && (
                    <button
                      type="button"
                      onClick={() => onClearMapping(field.key)}
                      className="size-5 rounded-full border bg-white text-[11px] leading-none hover:bg-zinc-100"
                      aria-label={`Clear ${field.key}`}
                    >
                      x
                    </button>
                  )}
                </div>
              </div>
              {mapping ? (
                <div className="mt-2 rounded-full bg-zinc-300 px-3 py-1 text-xs text-zinc-700">
                  {field.key}: {mapping.label}
                </div>
              ) : null}
            </li>
          )
        })}
      </ul>

      <SourcePickerDialog
        open={activeField != null}
        fieldName={activeField?.title ?? ''}
        groups={optionGroups}
        onClose={() => setActiveFieldKey(null)}
        onSelect={handleSelectSource}
      />
    </section>
  )
}
