import { ChatModel } from '../../types/chat-model.types'

import { calculateLLMCost } from './price-calculator'

describe('calculateLLMCost', () => {
  it.each(['gemini-3.8-flash', 'gemini-3.7-flash', 'gemini-3.6-flash'])(
    'uses the %s rates in force since 2027-01-01',
    (model) => {
      expect(
        calculateLLMCost({
          model: {
            providerType: 'gemini',
            providerId: 'gemini',
            id: model,
            model,
          } as ChatModel,
          usage: {
            prompt_tokens: 1_000_000,
            completion_tokens: 1_000_000,
            total_tokens: 2_000_000,
          },
        }),
      ).toBeCloseTo(9)
    },
  )
})
