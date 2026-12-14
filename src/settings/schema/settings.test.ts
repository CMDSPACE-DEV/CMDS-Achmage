import {
  DEFAULT_CHAT_MODELS,
  DEFAULT_CHAT_MODEL_ID,
  DEFAULT_EMBEDDING_MODELS,
  DEFAULT_PROVIDERS,
} from '../../constants'
import { API_IMAGE_MODEL_CATALOG } from '../../core/image/image-model-catalog'
import { DEFAULT_IMAGE_PROMPT_TEMPLATES } from '../../core/image/image-prompt-templates'
import { DEFAULT_RESEARCH_SOURCES } from '../../types/research.types'

import { SETTINGS_SCHEMA_VERSION, SETTING_MIGRATIONS } from './migrations'
import { smartComposerSettingsSchema } from './setting.types'
import { parseSmartComposerSettings } from './settings'

describe('parseSmartComposerSettings without a settings file', () => {
  let warn: jest.SpyInstance

  beforeEach(() => {
    warn = jest.spyOn(console, 'warn').mockImplementation(() => {})
  })

  afterEach(() => {
    warn.mockRestore()
  })

  // Obsidian's loadData() resolves to null before data.json exists.
  it.each([[null], [undefined], [{}]])(
    'starts %p at the current schema without the fallback warning',
    (input) => {
      expect(parseSmartComposerSettings(input)).toEqual(
        smartComposerSettingsSchema.parse({}),
      )
      expect(warn).not.toHaveBeenCalled()
    },
  )

  it('migrates v0 settings that never set an Ollama base URL', () => {
    const result = parseSmartComposerSettings({ chatModel: 'gpt-4o' })

    expect(warn).not.toHaveBeenCalled()
    expect(result.version).toBe(SETTINGS_SCHEMA_VERSION)
  })
})

describe('parseSmartComposerSettings', () => {
  it('should return default values for empty input', () => {
    const result = parseSmartComposerSettings({})
    expect(result).toEqual({
      version: SETTINGS_SCHEMA_VERSION,

      providers: [...DEFAULT_PROVIDERS],

      chatModels: [...DEFAULT_CHAT_MODELS],
      embeddingModels: [...DEFAULT_EMBEDDING_MODELS],

      chatModelId: DEFAULT_CHAT_MODEL_ID,
      embeddingModelId: 'openai/text-embedding-3-small',
      inlineEdit: {
        modelId: null,
        contextCharacters: 4000,
      },
      documentEditing: {
        largeEditRouting: 'auto-confirm',
        destinationFolder: 'CMDS Achmage/Document Drafts',
        preserveFrontmatter: true,
        concurrency: 1,
        retryLimit: 2,
      },
      imageGeneration: {
        modelId: 'gpt-5.6-sol (plan)',
        outputFolder: '',
        quality: 'high',
        concurrency: 1,
        destination: 'ask',
        eagle: {
          apiBaseUrl: 'http://localhost:41595',
          libraryPath: '',
          folderId: '',
          folderPath: '',
          linkStyle: 'vault-embed',
          removeVaultCopy: false,
          tags: 'cmds-achmage',
        },
        promptTemplates: DEFAULT_IMAGE_PROMPT_TEMPLATES,
        globalInstructions: '',
        templateByPurpose: {
          composer: '',
          text: '',
          selection: '',
          note: 'cmds-illustration',
          clipboard: '',
        },
        copyToClipboard: false,
        textCard: {
          style: 'cmds-dark',
          width: 1200,
          brand: 'CMDSPACE',
          insertEmbed: true,
        },
      },
      imageAnalysis: { modelId: null },
      artifacts: {
        outputFolder: 'CMDS Achmage/Artifacts',
      },
      appearance: {
        skinMode: 'follow-obsidian',
        accentPreset: 'skin',
        glow: 'skin',
      },

      systemPrompt: '',
      applyObsidianEditingRules: false,

      ragOptions: {
        retrievalMode: 'auto',
        folderReadMode: 'auto',
        chunkSize: 1000,
        thresholdTokens: 8192,
        exhaustiveDirectTokenLimit: 60000,
        minSimilarity: 0.0,
        limit: 10,
        planRerankCandidateLimit: 40,
        excludePatterns: [],
        includePatterns: [],
        respectObsidianExcludedFiles: true,
      },

      mcp: {
        routingMode: 'auto',
        executionMode: 'full-auto',
        connections: [],
      },
      research: {
        routingMode: 'auto',
        maxAutoSources: 2,
        sources: DEFAULT_RESEARCH_SOURCES,
      },

      chatOptions: {
        includeCurrentFileContent: true,
        enableTools: true,
        maxAutoIterations: 12,
      },
    })
  })

  it('drops v28 runtime health without changing provider or model choices', () => {
    const result = parseSmartComposerSettings({
      version: 28,
      providers: [...DEFAULT_PROVIDERS],
      chatModels: [...DEFAULT_CHAT_MODELS],
      chatModelId: DEFAULT_CHAT_MODEL_ID,
      nativeRuntimes: {
        claude: {
          status: 'ready',
          models: [{ id: 'sonnet', label: 'Sonnet' }],
        },
        gemini: {
          status: 'ready',
          models: [{ id: 'gemini-pro', label: 'Gemini Pro' }],
        },
      },
    })

    expect(result.version).toBe(SETTINGS_SCHEMA_VERSION)
    expect(result.providers).toEqual(DEFAULT_PROVIDERS)
    expect(result.chatModels).toEqual([
      ...DEFAULT_CHAT_MODELS,
      ...API_IMAGE_MODEL_CATALOG,
    ])
    expect(result.chatModelId).toBe(DEFAULT_CHAT_MODEL_ID)
    expect(result).not.toHaveProperty('nativeRuntimes')
  })

  it('upgrades v18 while preserving OpenAI OAuth and custom models', () => {
    const input = {
      version: 18,
      providers: [
        {
          type: 'openai-plan',
          id: 'openai-plan',
          oauth: {
            accessToken: 'openai-access',
            refreshToken: 'openai-refresh',
            expiresAt: 1_900_000_000_000,
            accountId: 'account-id',
          },
        },
        {
          type: 'anthropic-plan',
          id: 'anthropic-plan',
          oauth: {
            accessToken: 'claude-access',
            refreshToken: 'claude-refresh',
            expiresAt: 1_900_000_000_000,
          },
        },
        {
          type: 'openai-compatible',
          id: 'custom-provider',
          baseUrl: 'https://example.invalid/v1',
          apiKey: 'custom-key',
        },
      ],
      chatModels: [
        {
          providerType: 'openai-plan',
          providerId: 'openai-plan',
          id: 'gpt-5.5 (plan)',
          model: 'gpt-5.5',
          reasoning: { reasoning_effort: 'minimal' },
        },
        {
          providerType: 'anthropic-plan',
          providerId: 'anthropic-plan',
          id: 'claude-sonnet-4.6 (plan)',
          model: 'claude-sonnet-4-6',
          thinking: { enabled: true, budget_tokens: 4096 },
        },
        {
          providerType: 'openai-compatible',
          providerId: 'custom-provider',
          id: 'custom-model',
          model: 'custom-model',
        },
      ],
      chatModelId: 'gpt-5.5 (plan)',
      applyModelId: 'claude-sonnet-4.6 (plan)',
    }
    const before = JSON.parse(JSON.stringify(input)) as typeof input

    const result = parseSmartComposerSettings(input)

    expect(input).toEqual(before)
    expect(result.version).toBe(SETTINGS_SCHEMA_VERSION)
    expect(result.chatModelId).toBe('gpt-5.6-sol (plan)')
    expect(result.inlineEdit.modelId).toBe('claude-default (plan)')
    expect(result.providers).toEqual([
      expect.objectContaining({
        type: 'openai-plan',
        oauth: expect.objectContaining({ accessToken: 'openai-access' }),
      }),
      { type: 'anthropic-plan', id: 'anthropic-plan' },
      expect.objectContaining({
        type: 'openai-compatible',
        id: 'custom-provider',
      }),
    ])
    expect(result.chatModels).toContainEqual(
      expect.objectContaining({
        providerType: 'openai-compatible',
        providerId: 'custom-provider',
        id: 'custom-model',
        model: 'custom-model',
      }),
    )
    expect(
      result.chatModels.some((model) => model.id === 'gpt-5.5 (plan)'),
    ).toBe(false)
    expect(
      result.chatModels.some(
        (model) => model.id === 'claude-sonnet-4.6 (plan)',
      ),
    ).toBe(false)
  })
})

describe('protecting stored settings', () => {
  it('does not turn a migration exception into writable defaults', () => {
    const migrate = jest
      .spyOn(SETTING_MIGRATIONS[0], 'migrate')
      .mockImplementationOnce(() => {
        throw new Error('migration failed')
      })
    try {
      expect(() => parseSmartComposerSettings({ version: 0 })).toThrow(
        'migration failed',
      )
    } finally {
      migrate.mockRestore()
    }
  })
  it.each(
    [
      false,
      'not an object',
      [],
      { version: SETTINGS_SCHEMA_VERSION + 1 },
      { version: '1' },
      { version: -1 },
      { version: null },
      { version: SETTINGS_SCHEMA_VERSION, providers: [{ type: 'unknown' }] },
      { version: SETTINGS_SCHEMA_VERSION, chatModels: [null] },
    ].map((input) => [input]),
  )(
    'rejects unsafe input %p rather than returning writable defaults',
    (input) => {
      expect(() => parseSmartComposerSettings(input)).toThrow()
    },
  )
})
