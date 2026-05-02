import { useMemo, useReducer, useState } from 'react'
import { FormSelector } from '@/components/forms/FormSelector'
import { PrefillPanel } from '@/components/prefill/PrefillPanel'
import { directFormFieldsProvider } from '@/domain/sourceProviders/directFormFieldsProvider'
import { globalDataProvider } from '@/domain/sourceProviders/globalDataProvider'
import { transitiveFormFieldsProvider } from '@/domain/sourceProviders/transitiveFormFieldsProvider'
import { useActionBlueprintGraph } from '@/hooks/useActionBlueprintGraph'
import { prefillReducer } from '@/state/prefillState'
import type { PrefillMappingState } from '@/types/domain'

const sourceProviders = [
  directFormFieldsProvider,
  transitiveFormFieldsProvider,
  globalDataProvider,
]

function App() {
  const { data, isLoading, isError, error, refetch, isFetching } =
    useActionBlueprintGraph()
  const [selectedFormId, setSelectedFormId] = useState<string | null>(null)
  const [prefillState, dispatch] = useReducer(prefillReducer, {} as PrefillMappingState)

  const resolvedSelectedFormId = selectedFormId ?? data?.forms[0]?.nodeId ?? null

  const selectedForm = useMemo(
    () => data?.forms.find((form) => form.nodeId === resolvedSelectedFormId) ?? null,
    [data, resolvedSelectedFormId],
  )

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-8">
      <header className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Journey Builder Graph</h1>
          <p className="text-sm text-muted-foreground">
            Prefill data sources: direct upstream forms, transitive upstream forms, and global fields.
          </p>
        </div>
        <button
          type="button"
          onClick={() => refetch()}
          className="rounded-md border px-3 py-2 text-sm hover:bg-accent"
        >
          {isFetching ? 'Refreshing...' : 'Refresh'}
        </button>
      </header>

      {isLoading && (
        <section className="rounded-lg border p-4 text-sm">Loading graph...</section>
      )}

      {isError && (
        <section className="rounded-lg border border-destructive p-4 text-sm">
          <p className="font-medium text-destructive">Unable to load graph.</p>
          <p className="mt-1 text-muted-foreground">{error.message}</p>
        </section>
      )}

      {data && (
        <section className="space-y-4">
          <div className="rounded-lg border p-4">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Graph Overview</p>
            <h2 className="mt-1 text-lg font-medium">{data.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {data.description || 'No description'}
            </p>
            <div className="mt-3 flex gap-2 text-xs text-muted-foreground">
              <span className="rounded-full border px-2 py-0.5">{data.forms.length} forms</span>
              <span className="rounded-full border px-2 py-0.5">{data.edges.length} edges</span>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-[280px_1fr]">
            <FormSelector
              forms={data.forms}
              selectedFormId={resolvedSelectedFormId}
              onSelect={setSelectedFormId}
            />

            {selectedForm ? (
              <PrefillPanel
                graph={data}
                targetForm={selectedForm}
                providers={sourceProviders}
                mappings={prefillState[selectedForm.nodeId] ?? {}}
                onSetMapping={(fieldKey, source) => {
                  dispatch({
                    type: 'set_mapping',
                    formNodeId: selectedForm.nodeId,
                    fieldKey,
                    source,
                  })
                }}
                onClearMapping={(fieldKey) => {
                  dispatch({
                    type: 'clear_mapping',
                    formNodeId: selectedForm.nodeId,
                    fieldKey,
                  })
                }}
              />
            ) : (
              <section className="rounded-lg border p-4 text-sm">Select a form to edit prefill mappings.</section>
            )}
          </div>
        </section>
      )}
    </main>
  )
}

export default App
