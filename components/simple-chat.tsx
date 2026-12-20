'use client'

import { useState } from 'react'
import { useTheme } from 'next-themes'
import { Check, ChevronDown, Moon, Sun } from 'lucide-react'

const models = [
  { value: 'claude-haiku', label: 'Claude Haiku 4.5' },
  { value: 'claude-sonnet', label: 'Claude Sonnet 4.5' },
  { value: 'opencode-minimax', label: 'MiniMax M3.1 Flash' },
]

function AnthropicMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="anthropic-mark">
      <path d="M12 1.5 14.1 8l6.2-3.4-3.4 6.2 6.6 2.1-6.6 2.1 3.4 6.2-6.2-3.4L12 24l-2.1-6.2-6.2 3.4 3.4-6.2L.5 12.9l6.6-2.1-3.4-6.2L9.9 8 12 1.5Z" fill="currentColor" />
    </svg>
  )
}

export function SimpleChat() {
  const { resolvedTheme, setTheme } = useTheme()
  const [selectedModel, setSelectedModel] = useState(models[0].value)
  const [modelMenuOpen, setModelMenuOpen] = useState(false)
  const isDark = resolvedTheme === 'dark'
  const selected = models.find((model) => model.value === selectedModel) ?? models[0]

  return (
    <main className="home-page-shell flex min-h-dvh flex-col">
      <header className="flex items-center justify-end px-5 py-4 sm:px-8">
        <button
          type="button"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Light mode' : 'Dark mode'}
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          className="vector-theme-toggle flex h-10 w-10 items-center justify-center rounded-full transition"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </header>

      <section className="mx-auto flex w-full max-w-4xl flex-1 items-center justify-center px-4 pb-20 sm:px-8">
        <div className="home-prompt-card w-full">
          <textarea
            aria-label="Message"
            placeholder=""
            rows={3}
            className="block max-h-48 min-h-24 w-full resize-none bg-transparent px-5 py-4 text-sm outline-none"
          />
          <div className="prompt-card-toolbar">
            <div className="model-picker">
              {modelMenuOpen && (
                <div className="model-menu" role="listbox" aria-label="Choose a model">
                  {models.map((model) => (
                    <button
                      key={model.value}
                      type="button"
                      role="option"
                      aria-selected={selectedModel === model.value}
                      className="model-menu-option"
                      onClick={() => {
                        setSelectedModel(model.value)
                        setModelMenuOpen(false)
                      }}
                    >
                      <AnthropicMark />
                      <span>{model.label}</span>
                      {selectedModel === model.value && <Check className="model-menu-check" />}
                    </button>
                  ))}
                </div>
              )}
              <button
                type="button"
                className="model-picker-trigger"
                aria-label="Select model"
                aria-haspopup="listbox"
                aria-expanded={modelMenuOpen}
                onClick={() => setModelMenuOpen((open) => !open)}
              >
                <AnthropicMark />
                <span>{selected.label}</span>
                <ChevronDown aria-hidden="true" className={`model-picker-chevron ${modelMenuOpen ? 'is-open' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
