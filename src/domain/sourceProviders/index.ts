import type { SourceOptionGroup } from '@/types/domain'
import type { SourceProvider, SourceProviderContext } from './types'

export function buildSourceOptionGroups(
  providers: SourceProvider[],
  context: SourceProviderContext,
): SourceOptionGroup[] {
  return providers
    .map((provider) => ({
      providerId: provider.id,
      providerLabel: provider.label,
      options: provider.getOptions(context),
    }))
    .filter((group) => group.options.length > 0)
}

export type { SourceProvider, SourceProviderContext }
