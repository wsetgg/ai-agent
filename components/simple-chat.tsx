'use client'

import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'

export function SimpleChat() {
  const { resolvedTheme, setTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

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
        </div>
      </section>
    </main>
  )
}
