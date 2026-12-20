'use client'

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react'
import { useTheme } from 'next-themes'
import { ArrowUp, Loader2, Moon, Sun } from 'lucide-react'
import { Streamdown } from 'streamdown'

type Message = { role: 'user' | 'assistant'; content: string }

export function SimpleChat() {
  const { resolvedTheme, setTheme } = useTheme()
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, sending])

  async function sendMessage(event?: FormEvent) {
    event?.preventDefault()
    const content = input.trim()
    if (!content || sending) return

    const nextMessages: Message[] = [...messages, { role: 'user', content }]
    setMessages(nextMessages)
    setInput('')
    setError('')
    setSending(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'The message could not be sent.')
      setMessages([...nextMessages, { role: 'assistant', content: data.content }])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setMessages(nextMessages)
    } finally {
      setSending(false)
      textareaRef.current?.focus()
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      void sendMessage()
    }
  }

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

      <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 pb-6 sm:px-8">
        <div className="flex flex-1 flex-col justify-center">
          {messages.length === 0 ? (
            <div className="mb-8 text-center">
              <div className="mb-4 text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
                What are we building today?
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">A simple coding chat, powered by Claude.</p>
            </div>
          ) : (
            <div className="space-y-6 py-8">
              {messages.map((message, index) => (
                <article key={index} className={message.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                  <div
                    className={
                      message.role === 'user'
                        ? 'max-w-[88%] rounded-2xl rounded-br-md bg-blue-600 px-4 py-3 text-white shadow-lg shadow-blue-900/10'
                        : 'w-full max-w-[92%] text-slate-800 dark:text-slate-100'
                    }
                  >
                    {message.role === 'assistant' ? (
                      <div className="prose prose-slate max-w-none text-sm dark:prose-invert">
                        <Streamdown>{message.content}</Streamdown>
                      </div>
                    ) : (
                      <p className="whitespace-pre-wrap text-sm leading-6">{message.content}</p>
                    )}
                  </div>
                </article>
              ))}
              {sending && (
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <Loader2 className="h-4 w-4 animate-spin" /> Claude is thinking...
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        <form onSubmit={sendMessage} className="home-prompt-card">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message Claude..."
            rows={3}
            disabled={sending}
            className="block max-h-48 min-h-24 w-full resize-none bg-transparent px-5 py-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
          />
          <div className="home-prompt-controls flex items-center justify-between px-4 py-3">
            <span className="text-xs text-slate-500 dark:text-slate-400">Claude · Anthropic</span>
            <button
              type="submit"
              disabled={!input.trim() || sending}
              aria-label="Send message"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUp className="h-4 w-4" />}
            </button>
          </div>
        </form>
        {error && <p role="alert" className="mt-3 text-center text-sm text-red-600 dark:text-red-400">{error}</p>}
        <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-500">AI can make mistakes. Check important information.</p>
      </section>
    </main>
  )
}
