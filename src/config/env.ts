export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000',
  tenantId: import.meta.env.VITE_TENANT_ID ?? 'demo-tenant',
  blueprintId: import.meta.env.VITE_BLUEPRINT_ID ?? 'demo-blueprint',
}
