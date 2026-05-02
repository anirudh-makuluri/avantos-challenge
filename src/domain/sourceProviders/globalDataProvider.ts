import type { SourceOption } from '@/types/domain'
import type { SourceProvider } from './types'

const GLOBAL_DATA: SourceOption[] = [
  {
    id: 'global.client_name',
    label: 'Global -> Client Name',
    providerId: 'global-data',
  },
  {
    id: 'global.case_id',
    label: 'Global -> Case ID',
    providerId: 'global-data',
  },
  {
    id: 'global.current_date',
    label: 'Global -> Current Date',
    providerId: 'global-data',
  },
]

export const globalDataProvider: SourceProvider = {
  id: 'global-data',
  label: 'Global Data',
  getOptions: (): SourceOption[] => GLOBAL_DATA,
}
