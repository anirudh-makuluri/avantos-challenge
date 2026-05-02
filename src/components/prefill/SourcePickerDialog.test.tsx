import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import type { SourceOptionGroup } from '@/types/domain'
import { SourcePickerDialog } from './SourcePickerDialog'

const groups: SourceOptionGroup[] = [
  {
    providerId: 'direct-form-fields',
    providerLabel: 'Direct Dependencies',
    options: [
      {
        id: 'form-a.email',
        label: 'Form A -> Email',
        providerId: 'direct-form-fields',
        formNodeId: 'form-a',
        fieldKey: 'email',
      },
      {
        id: 'form-a.name',
        label: 'Form A -> Name',
        providerId: 'direct-form-fields',
        formNodeId: 'form-a',
        fieldKey: 'name',
      },
    ],
  },
  {
    providerId: 'global-data',
    providerLabel: 'Global Data',
    options: [
      {
        id: 'global.case_id',
        label: 'Global -> Case ID',
        providerId: 'global-data',
      },
    ],
  },
]

describe('SourcePickerDialog', () => {
  it('returns null when closed', () => {
    const { container } = render(
      <SourcePickerDialog
        open={false}
        fieldName="Email"
        groups={groups}
        onClose={vi.fn()}
        onSelect={vi.fn()}
      />,
    )

    expect(container).toBeEmptyDOMElement()
  })

  it('filters options by search and calls onSelect', () => {
    const onSelect = vi.fn()

    render(
      <SourcePickerDialog
        open
        fieldName="Email"
        groups={groups}
        onClose={vi.fn()}
        onSelect={onSelect}
      />,
    )

    fireEvent.change(screen.getByPlaceholderText('Search'), {
      target: { value: 'case id' },
    })

    fireEvent.click(screen.getByRole('button', { name: 'Global Data' }))
    fireEvent.click(screen.getByRole('button', { name: /Global -> Case ID/i }))

    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'global.case_id', providerId: 'global-data' }),
    )
  })

  it('closes when backdrop is clicked', () => {
    const onClose = vi.fn()

    const { container } = render(
      <SourcePickerDialog
        open
        fieldName="Email"
        groups={groups}
        onClose={onClose}
        onSelect={vi.fn()}
      />,
    )

    const overlay = container.firstElementChild as HTMLElement
    fireEvent.click(overlay)

    expect(onClose).toHaveBeenCalled()
  })
})
