import { useState, type KeyboardEvent } from 'react'
import type { Flashcard } from '../types'
import { shuffle } from '../utils/flashcards'

const buttonClasses =
  'min-h-10 rounded-full border border-lavender/30 px-4 text-sm font-semibold text-lavender hover:bg-lavender/10 focus-visible:outline-2 focus-visible:outline-lavender disabled:opacity-50'
const linkClasses = 'text-lavender underline underline-offset-4 hover:text-slate-100'

interface FlashcardViewerProps {
  deckTitle: string
  cards: Flashcard[]
  onExit: () => void
}

export function FlashcardViewer({ deckTitle, cards, onExit }: FlashcardViewerProps) {
  const [order, setOrder] = useState(() => cards.map((_, index) => index))
  const [position, setPosition] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [shuffled, setShuffled] = useState(false)

  const card = cards[order[position]]

  const goTo = (next: number) => {
    setPosition(((next % order.length) + order.length) % order.length)
    setFlipped(false)
  }

  function handleShuffle() {
    setOrder(shuffle(cards.map((_, index) => index)))
    setPosition(0)
    setFlipped(false)
    setShuffled(true)
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setFlipped((value) => !value)
    }
  }

  if (!card) return null

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onExit} className={buttonClasses}>
          ← All topics
        </button>
        <h2 className="font-display text-right text-sm font-bold text-slate-200 sm:text-base">{deckTitle}</h2>
      </div>

      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={flipped ? 'Showing answer. Press to show question.' : 'Showing question. Press to reveal answer.'}
        onClick={() => setFlipped((value) => !value)}
        onKeyDown={handleKeyDown}
        className="min-h-64 cursor-pointer rounded-2xl border border-lavender/20 bg-night-card p-5 shadow-[0_4px_20px_rgba(0,0,0,0.2)] transition-colors hover:bg-lavender/[0.04] focus-visible:outline-2 focus-visible:outline-lavender sm:min-h-72 sm:p-6"
      >
        {flipped ? (
          <div className="space-y-3">
            <p className="font-display text-xs font-semibold tracking-wide text-mint uppercase">Answer</p>
            <p className="text-base text-slate-100 sm:text-lg">{card.answer}</p>
            {(card.explanation || card.examples?.length || card.references?.length) && (
              <details className="pt-1 text-sm" onClick={(event) => event.stopPropagation()} onKeyDown={(event) => event.stopPropagation()}>
                <summary className="cursor-pointer rounded-lg font-semibold text-lavender focus-visible:outline-2 focus-visible:outline-lavender">
                  Learn more
                </summary>
                <div className="mt-2 space-y-3 text-slate-300">
                  {card.explanation && <p>{card.explanation}</p>}
                  {card.examples && card.examples.length > 0 && (
                    <ul className="list-disc space-y-1 pl-5">
                      {card.examples.map((example) => (
                        <li key={example}>{example}</li>
                      ))}
                    </ul>
                  )}
                  {card.references && card.references.length > 0 && (
                    <ul className="space-y-1">
                      {card.references.map((reference) => (
                        <li key={reference.url}>
                          <a
                            className={linkClasses}
                            href={reference.url}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(event) => event.stopPropagation()}
                          >
                            {reference.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </details>
            )}
          </div>
        ) : (
          <div className="flex h-full flex-col justify-between gap-4">
            <div className="space-y-3">
              <p className="font-display text-xs font-semibold tracking-wide text-lavender uppercase">Question</p>
              <p className="text-base text-slate-100 sm:text-lg">{card.question}</p>
            </div>
            <p className="text-xs text-slate-400">Tap to reveal answer</p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button type="button" className={buttonClasses} onClick={() => goTo(position - 1)}>
            ← Previous
          </button>
          <button type="button" className={buttonClasses} onClick={() => goTo(position + 1)}>
            Next →
          </button>
        </div>
        <button type="button" className={buttonClasses} onClick={handleShuffle}>
          🔀 Shuffle
        </button>
      </div>

      <p aria-live="polite" className="text-center text-sm text-slate-400">
        Card {position + 1} of {order.length}
        {shuffled && ' · shuffled'}
      </p>
    </div>
  )
}
