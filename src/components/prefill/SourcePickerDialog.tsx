import { useMemo, useState } from 'react'
import type { SourceOption, SourceOptionGroup } from '@/types/domain'

type Props = {
  open: boolean
  fieldName: string
  groups: SourceOptionGroup[]
  onClose: () => void
  onSelect: (option: SourceOption) => void
}

export function SourcePickerDialog({
  open,
  fieldName,
  groups,
  onClose,
  onSelect,
}: Props) {
  const [search, setSearch] = useState('')
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null)

  const filteredGroups = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) {
      return groups
    }

    return groups
      .map((group) => ({
        ...group,
        options: group.options.filter((option) =>
          option.label.toLowerCase().includes(query),
        ),
      }))
      .filter((group) => group.options.length > 0)
  }, [groups, search])

  const effectiveGroupId =
    selectedGroupId && filteredGroups.some((group) => group.providerId === selectedGroupId)
      ? selectedGroupId
      : filteredGroups[0]?.providerId ?? null

  const activeGroup =
    effectiveGroupId == null
      ? null
      : filteredGroups.find((group) => group.providerId === effectiveGroupId) ?? null

  if (!open) {
    return null
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[80vh] w-full max-w-4xl overflow-hidden rounded-md border bg-zinc-100 shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="border-b bg-zinc-100 px-4 py-3">
          <h3 className="text-[28px] leading-none text-zinc-800">Select data element to map</h3>
        </div>

        <div className="grid h-[60vh] grid-cols-[320px_1fr]">
          <div className="border-r bg-zinc-100 p-3">
            <h4 className="mb-3 text-sm font-semibold text-zinc-700">Available data</h4>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search"
              className="mb-3 w-full rounded-md border bg-white px-3 py-2 text-sm"
            />
            <ul className="space-y-1">
              {filteredGroups.map((group) => (
                <li key={group.providerId}>
                  <button
                    type="button"
                    onClick={() => setSelectedGroupId(group.providerId)}
                    className={`w-full rounded px-2 py-1 text-left text-sm ${
                      effectiveGroupId === group.providerId
                        ? 'bg-sky-100 text-zinc-800'
                        : 'text-zinc-700 hover:bg-zinc-200'
                    }`}
                  >
                    {group.providerLabel}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="overflow-auto bg-white p-3">
            {!activeGroup ? (
              <p className="text-sm text-zinc-500">No available prefill sources for {fieldName}.</p>
            ) : (
              <ul className="space-y-1">
                {activeGroup.options.map((option) => (
                  <li key={option.id}>
                    <button
                      type="button"
                      onClick={() => onSelect(option)}
                      className="w-full rounded px-2 py-1 text-left text-sm text-zinc-700 hover:bg-zinc-100"
                    >
                      {option.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 border-t bg-zinc-100 px-4 py-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-sky-300 bg-white px-4 py-1 text-xs text-sky-700"
          >
            CANCEL
          </button>
        </div>
      </div>
    </div>
  )
}
