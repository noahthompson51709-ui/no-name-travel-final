'use client'

import { useState } from 'react'
import { Sparkles, RotateCcw, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { quizQuestions, personas } from '@/lib/mock-data'

type Phase = 'intro' | 'quiz' | 'result'

export default function QuizPage() {
  const [phase, setPhase] = useState<Phase>('intro')
  const [current, setCurrent] = useState(0)
  const [votes, setVotes] = useState<Record<string, number>>({})
  const [selected, setSelected] = useState<string | null>(null)

  const question = quizQuestions[current]
  const total = quizQuestions.length

  function pick(persona: string) {
    setSelected(persona)
  }

  function next() {
    if (!selected) return
    const next = { ...votes, [selected]: (votes[selected] ?? 0) + 1 }
    setVotes(next)
    setSelected(null)

    if (current + 1 >= total) {
      setPhase('result')
    } else {
      setCurrent((c) => c + 1)
    }
  }

  function restart() {
    setPhase('intro')
    setCurrent(0)
    setVotes({})
    setSelected(null)
  }

  // Tally result — pick persona with most votes
  const resultPersona = Object.entries(votes).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'wanderer'
  const persona = personas[resultPersona]

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-10">
      {/* Intro */}
      {phase === 'intro' && (
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex size-20 items-center justify-center rounded-3xl bg-primary/10">
            <Sparkles className="size-10 text-primary" />
          </div>
          <div>
            <h1 className="font-serif text-4xl font-bold md:text-5xl">What kind of traveler are you?</h1>
            <p className="mt-3 text-pretty text-lg text-muted-foreground">
              {total} quick questions. Find your travel persona in under a minute.
            </p>
          </div>
          <Button size="lg" onClick={() => setPhase('quiz')} className="gap-2">
            Start the quiz
            <ChevronRight className="size-4" />
          </Button>
        </div>
      )}

      {/* Quiz */}
      {phase === 'quiz' && question && (
        <div className="flex flex-col gap-6">
          {/* Progress */}
          <div className="flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${((current) / total) * 100}%` }}
              />
            </div>
            <span className="shrink-0 text-sm text-muted-foreground">
              {current + 1} / {total}
            </span>
          </div>

          <h2 className="font-serif text-2xl font-bold md:text-3xl">{question.question}</h2>

          <div className="grid gap-3">
            {question.answers.map((answer) => (
              <button
                key={answer.text}
                type="button"
                onClick={() => pick(answer.persona)}
                className={cn(
                  'w-full rounded-2xl border-2 p-4 text-left text-sm font-medium transition-all',
                  selected === answer.persona
                    ? 'border-primary bg-primary/5 text-foreground'
                    : 'border-border bg-card hover:border-primary/50 hover:bg-muted/50',
                )}
              >
                {answer.text}
              </button>
            ))}
          </div>

          <Button
            onClick={next}
            disabled={!selected}
            size="lg"
            className="gap-2 self-end"
          >
            {current + 1 === total ? 'See my result' : 'Next'}
            <ChevronRight className="size-4" />
          </Button>
        </div>
      )}

      {/* Result */}
      {phase === 'result' && persona && (
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="text-7xl">{persona.emoji}</div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Your travel persona
            </p>
            <h2 className="mt-1 font-serif text-4xl font-bold md:text-5xl">{persona.title}</h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground max-w-md mx-auto">
              {persona.blurb}
            </p>
          </div>

          {/* Breakdown */}
          <Card className="w-full p-5 text-left">
            <p className="mb-3 text-sm font-semibold">How you voted</p>
            <div className="flex flex-col gap-2">
              {Object.entries(personas).map(([key, p]) => {
                const count = votes[key] ?? 0
                const pct = Math.round((count / total) * 100)
                return (
                  <div key={key} className="flex items-center gap-3">
                    <span className="text-lg">{p.emoji}</span>
                    <div className="flex-1">
                      <div className="mb-1 flex justify-between text-xs">
                        <span className="font-medium">{p.title}</span>
                        <span className="text-muted-foreground">{pct}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary transition-all duration-700"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>

          <Button variant="outline" onClick={restart} className="gap-2">
            <RotateCcw className="size-4" />
            Retake the quiz
          </Button>
        </div>
      )}
    </main>
  )
}
