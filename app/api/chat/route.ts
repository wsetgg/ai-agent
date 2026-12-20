import { NextRequest, NextResponse } from 'next/server'

type ChatMessage = { role: 'user' | 'assistant'; content: string }

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'Anthropic API key is not configured on the server.' }, { status: 503 })
    }

    const body = (await request.json()) as { messages?: ChatMessage[] }
    if (!Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json({ error: 'At least one message is required.' }, { status: 400 })
    }

    const messages = body.messages.slice(-30).map((message) => {
      if (!message || !['user', 'assistant'].includes(message.role) || typeof message.content !== 'string') {
        throw new Error('Invalid message format.')
      }
      return { role: message.role, content: message.content.slice(0, 20000) }
    })

    const anthropicResponse = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-5-20250929',
        max_tokens: 4096,
        messages,
      }),
      signal: AbortSignal.timeout(120000),
    })

    const data = await anthropicResponse.json()
    if (!anthropicResponse.ok) {
      return NextResponse.json(
        { error: data.error?.message || 'Anthropic could not complete the request.' },
        { status: anthropicResponse.status },
      )
    }

    const content = Array.isArray(data.content)
      ? data.content.filter((block: { type?: string }) => block.type === 'text').map((block: { text?: string }) => block.text || '').join('\n')
      : ''

    return NextResponse.json({ content })
  } catch (error) {
    console.error('Chat request failed:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unable to complete the chat request.' },
      { status: 500 },
    )
  }
}
