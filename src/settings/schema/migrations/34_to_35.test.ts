import { ANTHROPIC_PRICES } from '../../../constants'
import { parseSmartComposerSettings } from '../settings'

import { migrateFrom34To35 } from './34_to_35'

const ids = ['claude-opus-5-6', 'claude-sonnet-5-6']

describe('Claude 5.6 API models', () => {
  it.each([null, 32, 33, 34])(
    'adds each API model once from %p without pinning Plan',
    (version) => {
      const settings = parseSmartComposerSettings(
        version === null ? null : { version, chatModels: [] },
      )
      expect(settings.version).toBe(35)
      for (const model of ids) {
        const rows = settings.chatModels.filter((row) => row.model === model)
        expect(rows).toHaveLength(1)
        expect(rows[0]).toMatchObject({
          providerType: 'anthropic',
          providerId: 'anthropic',
        })
      }
      expect(ids.map((id) => ANTHROPIC_PRICES[id])).toEqual([
        { input: 4, output: 20 },
        { input: 2, output: 10 },
      ])
      const again = parseSmartComposerSettings(settings)
      expect(
        again.chatModels.filter((row) => ids.includes(row.model)),
      ).toHaveLength(2)
      const removed = {
        ...again,
        chatModels: again.chatModels.filter((row) => !ids.includes(row.model)),
      }
      expect(parseSmartComposerSettings(removed)).toEqual(removed)
    },
  )
  it('preserves selections, renamed disabled entries and occupied IDs', () => {
    const original = {
      version: 34,
      chatModelId: 'selected',
      inlineEdit: { modelId: 'selected' },
      chatModels: [
        {
          id: 'private-label',
          model: ids[0],
          providerType: 'anthropic',
          providerId: 'anthropic',
          enable: false,
        },
        {
          id: 'claude-sonnet-5.6',
          model: 'custom',
          providerType: 'openai',
          providerId: 'openai',
        },
        {
          id: 'selected',
          model: 'opus',
          providerType: 'anthropic-plan',
          providerId: 'anthropic-plan',
        },
      ],
    }
    const next = migrateFrom34To35(original)
    expect(next).toEqual({ ...original, version: 35 })
    expect(migrateFrom34To35(next)).toEqual(next)
    expect(() =>
      parseSmartComposerSettings({ version: 34, chatModels: [null] }),
    ).toThrow()
  })
})
