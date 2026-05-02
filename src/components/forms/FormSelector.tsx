import type { FormInstance } from '@/types/domain'

type Props = {
  forms: FormInstance[]
  selectedFormId: string | null
  onSelect: (formNodeId: string) => void
}

export function FormSelector({ forms, selectedFormId, onSelect }: Props) {
  return (
    <aside className="rounded-lg border p-3">
      <h2 className="mb-1 text-sm font-semibold">Forms</h2>
      <p className="mb-3 text-xs text-muted-foreground">Select a form to edit its prefill mappings.</p>
      <ul className="space-y-2">
        {forms.map((form) => {
          const selected = form.nodeId === selectedFormId

          return (
            <li key={form.nodeId}>
              <button
                type="button"
                onClick={() => onSelect(form.nodeId)}
                className={`w-full rounded-md border px-3 py-2 text-left text-sm transition ${
                  selected
                    ? 'border-primary bg-secondary text-secondary-foreground shadow-sm'
                    : 'hover:bg-accent'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="font-medium">{form.name}</div>
                  {selected ? (
                    <span className="rounded-full border px-2 py-0.5 text-[10px]">Selected</span>
                  ) : null}
                </div>
                <div className="text-xs text-muted-foreground">{form.fields.length} fields</div>
              </button>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}
