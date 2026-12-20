'use client'

import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'

export function SimpleChat() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <main className="home-page-shell flex min-h-dvh flex-col">
      <header className="flex items-center justify-end px-5 py-4 sm:px-8">
        <button
          type="button"
          aria-label={resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={resolvedTheme === 'dark' ? 'Light mode' : 'Dark mode'}
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/65 text-slate-700 shadow-sm backdrop-blur transition hover:scale-105 hover:bg-white dark:border-blue-300/20 dark:bg-slate-900/65 dark:text-blue-100 dark:hover:bg-slate-800"
        >
          {resolvedTheme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </header>

      <section className="mx-auto flex w-full max-w-4xl flex-1 items-center px-4 pb-20 sm:px-8">
        <div className="home-prompt-card w-full">
          <textarea
            aria-label="Message"
            placeholder=""
            rows={3}
            className="block max-h-48 min-h-24 w-full resize-none bg-transparent px-5 py-4 text-sm text-slate-900 outline-none dark:text-slate-100"
          />
        </div>
      </section>
    </main>
  )
}
