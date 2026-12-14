import { mergeImageModelCatalog } from '../../core/image/image-model-catalog'

import { SETTINGS_SCHEMA_VERSION, SETTING_MIGRATIONS } from './migrations'
import {
  SmartComposerSettings,
  smartComposerSettingsSchema,
} from './setting.types'

function migrateSettings(data: unknown): Record<string, unknown> {
  if (data === null || data === undefined)
    return { version: SETTINGS_SCHEMA_VERSION }
  if (typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('Invalid settings document')
  }
  if (Object.keys(data).length === 0)
    return { version: SETTINGS_SCHEMA_VERSION }

  let currentData = { ...(data as Record<string, unknown>) }
  const version = currentData.version === undefined ? 0 : currentData.version
  if (
    typeof version !== 'number' ||
    !Number.isInteger(version) ||
    version < 0 ||
    version > SETTINGS_SCHEMA_VERSION
  ) {
    throw new Error('Unsupported settings version')
  }

  let currentVersion = version
  for (const migration of SETTING_MIGRATIONS) {
    if (
      currentVersion >= migration.fromVersion &&
      currentVersion < migration.toVersion &&
      migration.toVersion <= SETTINGS_SCHEMA_VERSION
    ) {
      currentData = migration.migrate(currentData)
      currentVersion = migration.toVersion
    }
  }

  return currentData
}

export function parseSmartComposerSettings(
  data: unknown,
): SmartComposerSettings {
  const migratedData = migrateSettings(data)
  // An invalid entry would trigger .catch() on the entire list and discard
  // unrelated custom models or credentials on the next save (R-070).
  for (const key of ['providers', 'chatModels', 'embeddingModels'] as const) {
    if (migratedData[key] !== undefined) {
      smartComposerSettingsSchema.shape[key]
        .removeCatch()
        .parse(migratedData[key])
    }
  }
  return smartComposerSettingsSchema.parse({
    ...migratedData,
    chatModels: mergeImageModelCatalog(migratedData.chatModels),
  })
}
