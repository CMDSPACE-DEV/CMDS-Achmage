/** @jest-environment jsdom */
import { EditorView } from '@codemirror/view'
import { App } from 'obsidian'

import { InlineEditWidget } from './InlineEditController'

// The DOM suite never invokes retrieval; avoid initializing its Node-only
// tracing dependency in jsdom.
jest.mock('langchain/text_splitter', () => ({
  RecursiveCharacterTextSplitter: jest.fn(),
}))

jest.mock('obsidian', () => ({
  ...jest.requireActual<typeof import('obsidian')>('obsidian'),
  setIcon: jest.fn(),
}))
jest.mock('../../utils/fuzzy-search', () => ({
  fuzzySearch: (app: App, query: string) =>
    query === '한' ? [{ type: 'file', file: { path: '한국.md' } }] : [],
}))

type Session = ConstructorParameters<typeof InlineEditWidget>[0]

function session(overrides: Partial<Session> = {}): Session {
  return {
    app: {} as App,
    id: 'test',
    from: 0,
    to: 4,
    insertAt: 4,
    ignoredInsertions: [],
    original: '원문',
    snapshot: '원문',
    filePath: 'note.md',
    targetLabel: 'Selection',
    status: 'preview',
    mode: 'replace',
    replacement: '수정된 원문',
    references: [],
    researchOptions: [],
    referenceScope: 'auto',
    referenceWarnings: [],
    referenceSources: [],
    getDraft: jest.fn(),
    updateDraft: jest.fn(),
    submit: jest.fn(),
    accept: jest.fn(),
    close: jest.fn(),
    renderMarkdown: jest.fn().mockResolvedValue(undefined),
    ...overrides,
  }
}

function promptSession(status: 'prompt' | 'clarification' = 'prompt') {
  return session({
    status,
    app: { vault: { getFileByPath: jest.fn() } } as unknown as App,
    getDraft: jest.fn().mockReturnValue({
      prompt: '요약',
      mode: 'auto',
      references: [],
      referenceScope: 'auto',
    }),
  })
}

function mount(doc: Document, state: Session) {
  Object.defineProperty(doc, 'win', {
    configurable: true,
    value: {
      createEl: (tag: string) => doc.createElement(tag),
      createDiv: () => doc.createElement('div'),
      createSpan: () => doc.createElement('span'),
    },
  })
  const widget = new InlineEditWidget(state)
  const host = widget.toDOM({ dom: doc.body } as EditorView)
  doc.body.append(host)
  return { widget, host }
}

describe('inline edit stylesheet integration', () => {
  afterEach(() => document.body.replaceChildren())

  it('mounts accessible preview and working actions in the stylesheet document', () => {
    const state = session()
    const { widget, host } = mount(document, state)
    expect(host.shadowRoot).toBeNull()
    expect(host.querySelector('style')).toBeNull()
    expect(host.querySelector('section')?.getAttribute('aria-label')).toBe(
      'CMDS Achmage inline edit',
    )
    const accept = Array.from(host.querySelectorAll('button')).find((button) =>
      button.textContent?.includes('Accept'),
    )
    accept?.click()
    expect(state.accept).toHaveBeenCalledTimes(1)
    host.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    expect(state.close).toHaveBeenCalledTimes(1)
    widget.destroy()
  })

  it('keeps the instruction input out of Obsidian prompt classes', () => {
    // Obsidian 1.15 app.css styles these globally for its own modals; `.prompt`
    // is position: absolute and floated the light-DOM input (#112, R-064).
    const obsidianPromptClasses = [
      'prompt',
      'prompt-input',
      'prompt-input-container',
      'prompt-input-cta',
      'prompt-instruction',
      'prompt-instruction-command',
      'prompt-instructions',
      'prompt-results',
    ]
    const { widget, host } = mount(
      document,
      session({
        status: 'prompt',
        getDraft: jest.fn().mockReturnValue({
          prompt: '',
          mode: 'auto',
          references: [],
          referenceScope: 'auto',
        }),
      }),
    )
    const input = host.querySelector('textarea')
    expect(input?.classList.contains('edit-instruction')).toBe(true)
    for (const name of obsidianPromptClasses) {
      expect(host.querySelector(`.${name}`)).toBeNull()
    }
    widget.destroy()
  })

  it('uses the editor document when the editor is in another window', () => {
    const popout = document.implementation.createHTMLDocument('popout')
    const { widget, host } = mount(popout, session())
    expect(host.ownerDocument).toBe(popout)
    expect(host.querySelector('section')?.ownerDocument).toBe(popout)
    expect(host.querySelector('style')).toBeNull()
    widget.destroy()
  })

  it('updates appearance attributes and disconnects the observer on destroy', async () => {
    const { widget, host } = mount(document, session())
    const initial = host.dataset.skin
    document.body.setAttribute('data-ach-skin-mode', 'studio-console')
    document.body.classList.add('theme-dark')
    await Promise.resolve()
    expect(host.dataset.skin).toBe('cmds-dark')
    widget.destroy()
    document.body.classList.remove('theme-dark')
    document.body.removeAttribute('data-ach-skin-mode')
    await Promise.resolve()
    expect(host.dataset.skin).toBe('cmds-dark')
    expect(initial).toBeDefined()
  })
})

describe('inline composition', () => {
  afterEach(() => {
    jest.useRealTimers()
    document.body.replaceChildren()
  })

  it.each(['prompt', 'clarification'] as const)(
    'leaves composition keys to the IME in %s',
    (status) => {
      const state = promptSession(status)
      const { widget, host } = mount(document, state)
      const input = host.querySelector('textarea')
      if (!input) throw new Error('Missing instruction input')
      input.value = '요약해'
      for (const key of ['Enter', 'Escape']) {
        for (const flags of [{ isComposing: true }, { keyCode: 229 }]) {
          const event = new KeyboardEvent('keydown', {
            key,
            ...flags,
            bubbles: true,
            cancelable: true,
          })
          input.dispatchEvent(event)
          expect(event.defaultPrevented).toBe(false)
        }
      }
      input.dispatchEvent(new CompositionEvent('compositionstart'))
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))
      input.dispatchEvent(new CompositionEvent('compositionend'))
      input.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true }),
      )
      expect(state.submit).not.toHaveBeenCalled()
      expect(state.close).not.toHaveBeenCalled()
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))
      expect(state.submit).toHaveBeenCalledTimes(1)
      widget.destroy()
    },
  )

  it('shows a live mention but only commits it after composition', () => {
    jest.useFakeTimers()
    const state = promptSession()
    const { widget, host } = mount(document, state)
    const input = host.querySelector('textarea')
    if (!input) throw new Error('Missing instruction input')
    input.dispatchEvent(new CompositionEvent('compositionstart'))
    input.value = '@한'
    input.dispatchEvent(new InputEvent('input', { isComposing: true }))
    jest.advanceTimersByTime(100)
    expect(host.querySelector('.reference-option')?.textContent).toContain(
      '한국.md',
    )
    expect(state.updateDraft).toHaveBeenCalledWith(
      expect.objectContaining({ prompt: '@한' }),
    )
    host.querySelector<HTMLButtonElement>('.reference-option')?.click()
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' }))
    input.dispatchEvent(new CompositionEvent('compositionend'))
    input.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', keyCode: 229 }),
    )
    expect(input.value).toBe('@한')
    expect(state.submit).not.toHaveBeenCalled()
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))
    expect(input.value).toBe('')
    expect(host.querySelectorAll('.reference-chip')).toHaveLength(1)
    input.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Backspace', keyCode: 229 }),
    )
    expect(host.querySelectorAll('.reference-chip')).toHaveLength(1)
    widget.destroy()
  })
})
