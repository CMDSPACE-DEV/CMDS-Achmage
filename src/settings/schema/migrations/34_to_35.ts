import type { SettingMigration } from '../setting.types'

// Frozen additions, not the moving defaults. Deleted entries stay deleted on
// later launches, and account-specific Plan models come from runtime discovery.
const additions = [
  ['anthropic', 'claude-opus-5-6', 'claude-opus-5.6'],
  ['anthropic', 'claude-sonnet-5-6', 'claude-sonnet-5.6'],
] as const

export const migrateFrom34To35: SettingMigration['migrate'] = (data) => {
  if (!Array.isArray(data.chatModels)) return { ...data, version: 35 }
  const chatModels: unknown[] = [...data.chatModels]
  for (const [providerType, model, id] of additions) {
    const exists = chatModels.some((entry) => {
      if (!entry || typeof entry !== 'object') return false
      const row = entry as Record<string, unknown>
      return (
        row.id === id ||
        (row.providerType === providerType &&
          row.providerId === providerType &&
          row.model === model)
      )
    })
    if (!exists)
      chatModels.push({ providerType, providerId: providerType, id, model })
  }
  return { ...data, chatModels, version: 35 }
}
