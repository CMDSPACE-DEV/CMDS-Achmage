import { SettingMigration } from '../setting.types'

import type { SavedEntry } from './migrationUtils'

// Provider IDs at version 3 (hardcoded to avoid dependency on current constants)
const V3_PROVIDER_IDS = {
  'lm-studio': 'lm-studio',
  deepseek: 'deepseek',
  morph: 'morph',
} as const

export const NEW_DEFAULT_PROVIDERS: { type: string; id: string }[] = [
  {
    type: 'lm-studio',
    id: V3_PROVIDER_IDS['lm-studio'],
  },
  {
    type: 'deepseek',
    id: V3_PROVIDER_IDS.deepseek,
  },
  {
    type: 'morph',
    id: V3_PROVIDER_IDS.morph,
  },
]

export const NEW_DEFAULT_CHAT_MODELS: {
  providerType: string
  providerId: string
  id: string
  model: string
}[] = [
  {
    providerType: 'deepseek',
    providerId: V3_PROVIDER_IDS.deepseek,
    id: 'deepseek-chat',
    model: 'deepseek-chat',
  },
  {
    providerType: 'deepseek',
    providerId: V3_PROVIDER_IDS.deepseek,
    id: 'deepseek-reasoner',
    model: 'deepseek-reasoner',
  },
  {
    providerType: 'morph',
    providerId: V3_PROVIDER_IDS.morph,
    id: 'morph-v0',
    model: 'morph-v0',
  },
]

export const migrateFrom2To3: SettingMigration['migrate'] = (data) => {
  const newData = { ...data }
  newData.version = 3

  // Handle providers migration
  if ('providers' in newData && Array.isArray(newData.providers)) {
    const providers = newData.providers as SavedEntry[]
    const existingProvidersMap = new Map(
      providers.map((provider) => [provider.id, provider]),
    )

    // Add new providers, overriding provider type if ID exists
    for (const newProvider of NEW_DEFAULT_PROVIDERS) {
      const existingProvider = existingProvidersMap.get(newProvider.id)
      if (existingProvider) {
        // Override the provider type while keeping other settings
        existingProvider.type = newProvider.type
      } else {
        // Add new provider
        providers.push({ ...newProvider })
      }
    }
  }

  // Handle chat models migration
  if ('chatModels' in newData && Array.isArray(newData.chatModels)) {
    const chatModels = newData.chatModels as SavedEntry[]
    const existingModelsMap = new Map(
      chatModels.map((model) => [model.id, model]),
    )

    // Add new chat models, overriding if ID exists
    for (const newModel of NEW_DEFAULT_CHAT_MODELS) {
      const existingModel = existingModelsMap.get(newModel.id)
      if (existingModel) {
        // Override the model while keeping any custom settings
        Object.assign(existingModel, newModel)
      } else {
        // Add new model
        chatModels.push({ ...newModel })
      }
    }
  }

  return newData
}
