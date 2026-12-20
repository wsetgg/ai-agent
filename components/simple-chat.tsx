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
    <svg aria-hidden="true" viewBox="0 0 24 24" className="anthropic-mark" fill="currentColor">
      <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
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
