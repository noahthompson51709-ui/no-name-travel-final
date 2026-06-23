'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Sparkles, MapPin, Utensils, Backpack } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

type Message = {
  id: string
  role: 'user' | 'assistant'
  content: string
}

const SUGGESTIONS = [
  { icon: MapPin, text: 'Best neighborhoods to stay in Tokyo?' },
  { icon: Utensils, text: 'What should I eat in Lisbon?' },
  { icon: Backpack, text: 'What to pack for a week in Southeast Asia?' },
  { icon: Sparkles, text: 'Hidden gems in Greece beyond Santorini?' },
]

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-1 py-2">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="block h-2 w-2 rounded-full bg-muted-foreground/50 animate-bounce"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  )
}

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return
    const userMsg: Message = { id: crypto.randomUUID(), role: 'user', content: text.trim() }
    const next = [...messages, userMsg]
    setMessages(next)
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: next.map((m) => ({ role: m.role, content: m.content })),
        }),
      })

      if (!res.ok) throw new Error('Request failed')
      const data = await res.json()
      const assistantText =
        data?.content?.[0]?.text ?? "Sorry, I couldn't reach the travel guide right now."

      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: 'assistant', content: assistantText },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: "Sorry, something went wrong. Check that your Anthropic API key is set and try again.",
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  function handleKey(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  const empty = messages.length === 0

  return (
    <main className="mx-auto flex h-[calc(100vh-4rem)] w-full max-w-3xl flex-col px-4">
      {/* Header */}
      <div className="shrink-0 py-6">
        <h1 className="font-serif text-3xl font-bold md:text-4xl">AI travel guide</h1>
        <p className="mt-1 text-muted-foreground">
          Ask anything — itineraries, hidden gems, what to pack, local tips.
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto pb-4">
        {empty && (
          <div className="flex flex-col items-center gap-6 pt-8">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10">
              <Bot className="size-8 text-primary" />
            </div>
            <p className="text-center text-muted-foreground">
              Your personal travel guide is ready. Try one of these:
            </p>
            <div className="grid w-full gap-3 sm:grid-cols-2">
              {SUGGESTIONS.map(({ icon: Icon, text }) => (
                <button
                  key={text}
                  onClick={() => sendMessage(text)}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 text-left text-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-sm"
                >
                  <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn('flex gap-3', msg.role === 'user' && 'flex-row-reverse')}
            >
              {/* Avatar */}
              <div
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full',
                  msg.role === 'assistant' ? 'bg-primary/10' : 'bg-secondary',
                )}
              >
                {msg.role === 'assistant' ? (
                  <Bot className="size-4 text-primary" />
                ) : (
                  <User className="size-4 text-secondary-foreground" />
                )}
              </div>

              {/* Bubble */}
              <div
                className={cn(
                  'max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                  msg.role === 'assistant'
                    ? 'bg-card border border-border'
                    : 'bg-primary text-primary-foreground',
                )}
              >
                {msg.content.split('\n').map((line, i) => (
                  <p key={i} className={i > 0 ? 'mt-2' : ''}>
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Bot className="size-4 text-primary" />
              </div>
              <div className="rounded-2xl border border-border bg-card px-4">
                <TypingDots />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input bar */}
      <div className="shrink-0 border-t border-border pb-6 pt-4">
        <div className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask about any destination…"
            className="min-h-[48px] resize-none"
            rows={1}
            disabled={loading}
          />
          <Button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || loading}
            size="icon"
            className="h-12 w-12 shrink-0"
          >
            <Send className="size-4" />
            <span className="sr-only">Send</span>
          </Button>
        </div>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          Press Enter to send · Shift+Enter for a new line
        </p>
      </div>
    </main>
  )
}
