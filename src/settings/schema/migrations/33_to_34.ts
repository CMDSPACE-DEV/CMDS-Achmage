import type { SettingMigration } from '../setting.types'

// Frozen additions, not the moving defaults. Deleted entries stay deleted on
// later launches, and account-specific Plan models come from runtime discovery.
const additions = [
  ['anthropic', 'claude-fable-5-2', 'claude-fable-5.2'],
  ['openai', 'gpt-6.3-astra'],
  ['openai', 'gpt-6.2-sol'],
  ['openai', 'gpt-6.1-terra'],
  ['gemini', 'gemini-helium'],
  ['gemini', 'gemini-4-neon'],
  ['gemini', 'gemini-4-carbon'],
] as const

export const migrateFrom33To34: SettingMigration['migrate'] = (data) => {
  if (!Array.isArray(data.chatModels)) return { ...data, version: 34 }
  const chatModels: unknown[] = [...data.chatModels]
  for (const [providerType, model, id = model] of additions) {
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
  return { ...data, chatModels, version: 34 }
}
