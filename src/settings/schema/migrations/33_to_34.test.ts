import { parseSmartComposerSettings } from '../settings'

const additions = [
  'claude-fable-5-2',
  'gpt-6.3-astra',
  'gpt-6.2-sol',
  'gpt-6.1-terra',
  'gemini-4-carbon',
  'gemini-4-neon',
  'gemini-helium',
]

describe('December chat catalog', () => {
  it.each([null, 32, 33])('seeds new API entries once from %p', (version) => {
    const settings = parseSmartComposerSettings(
      version === null ? null : { version, chatModels: [] },
    )
    for (const model of additions) {
      const entries = settings.chatModels.filter((m) => m.model === model)
      expect(entries).toHaveLength(1)
      expect(entries[0].providerType).not.toMatch(/-plan$/)
    }
    // Fresh installs gain the separate image catalog on their first reload.
    const reloaded = parseSmartComposerSettings(settings)
    expect(
      reloaded.chatModels.filter((m) => additions.includes(m.model)),
    ).toEqual(settings.chatModels.filter((m) => additions.includes(m.model)))
    expect(parseSmartComposerSettings(reloaded)).toEqual(reloaded)
    const deleted = {
      ...reloaded,
      chatModels: reloaded.chatModels.filter(
        (m) => m.model !== 'gemini-helium',
      ),
    }
    expect(parseSmartComposerSettings(deleted)).toEqual(deleted)
  })

  it('preserves disabled custom names, ID collisions, and Plan choices', () => {
    const entries = [
      {
        providerType: 'gemini',
        providerId: 'gemini',
        id: 'Custom',
        model: 'gemini-helium',
        enable: false,
      },
      {
        providerType: 'openai',
        providerId: 'openai',
        id: 'gpt-6.2-sol',
        model: 'custom-vendor-id',
      },
      {
        providerType: 'openai-plan',
        providerId: 'openai-plan',
        id: 'Selected',
        model: 'gpt-6.3-astra',
        reasoning: { reasoning_effort: 'high' },
      },
    ]
    const settings = parseSmartComposerSettings({
      version: 33,
      chatModels: entries,
      chatModelId: 'Selected',
      inlineEdit: { modelId: 'Selected', contextCharacters: 4000 },
      imageGeneration: {
        ...parseSmartComposerSettings(null).imageGeneration,
        modelId: 'gpt-5.6-terra (plan)',
      },
    })
    expect(settings.chatModels).toEqual(expect.arrayContaining(entries))
    expect(
      settings.chatModels.filter((m) => m.model === 'gemini-helium'),
    ).toHaveLength(1)
    expect(
      settings.chatModels.filter((m) => m.id === 'gpt-6.2-sol'),
    ).toHaveLength(1)
    expect(
      settings.chatModels.filter((m) => m.model === 'gpt-6.3-astra'),
    ).toHaveLength(2)
    expect(settings.chatModelId).toBe('Selected')
    expect(settings.inlineEdit.modelId).toBe('Selected')
    expect(settings.imageGeneration.modelId).toBe('gpt-5.6-terra (plan)')
  })
  it('does not normalize a corrupt catalog into defaults', () => {
    expect(() =>
      parseSmartComposerSettings({ version: 33, chatModels: [null] }),
    ).toThrow()
  })
})
