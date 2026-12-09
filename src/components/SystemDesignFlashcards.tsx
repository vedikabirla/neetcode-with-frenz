import { useState } from 'react'
import { flashcardTopics } from '../data/flashcards'
import type { Flashcard } from '../types'
import { countTopicCards } from '../utils/flashcards'
import { FlashcardViewer } from './FlashcardViewer'

interface ActiveDeck {
  title: string
  cards: Flashcard[]
}

export function SystemDesignFlashcards() {
  const [activeDeck, setActiveDeck] = useState<ActiveDeck | null>(null)

  if (activeDeck) {
    return (
      <FlashcardViewer deckTitle={activeDeck.title} cards={activeDeck.cards} onExit={() => setActiveDeck(null)} />
    )
  }

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-lavender/20 bg-night-card p-4 sm:p-5">
        <h2 className="font-display text-xl font-bold text-slate-50">System Design Flashcards</h2>
        <p className="mt-1 text-sm text-slate-300">
          Pick a topic to study it end to end, or jump into a single subtopic. Tap a card to flip it, then shuffle
          or step through at your own pace.
        </p>
      </section>

      {flashcardTopics.map((topic) => {
        const topicCardCount = countTopicCards(topic)
        const allTopicCards = topic.subtopics.flatMap((subtopic) => subtopic.cards)
        return (
          <section key={topic.id} className="rounded-2xl border border-lavender/20 bg-night-card p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-50">{topic.title}</h3>
                {topic.description && <p className="mt-1 text-sm text-slate-300">{topic.description}</p>}
              </div>
              <button
                type="button"
                className="min-h-10 shrink-0 rounded-full border border-lavender/30 bg-night px-4 text-sm font-semibold text-lavender hover:bg-lavender/10 focus-visible:outline-2 focus-visible:outline-lavender"
                onClick={() => setActiveDeck({ title: topic.title, cards: allTopicCards })}
              >
                Study all {topicCardCount} cards
              </button>
            </div>

            <ul className="mt-4 divide-y divide-white/5 border-t border-white/5">
              {topic.subtopics.map((subtopic) => (
                <li key={subtopic.id}>
                  <button
                    type="button"
                    className="flex w-full min-h-14 items-center justify-between gap-3 py-3 text-left hover:bg-lavender/[0.06] focus-visible:outline-2 focus-visible:outline-lavender"
                    onClick={() => setActiveDeck({ title: `${topic.title} · ${subtopic.title}`, cards: subtopic.cards })}
                  >
                    <span>
                      <span className="block text-sm font-semibold text-slate-100">{subtopic.title}</span>
                      {subtopic.description && (
                        <span className="mt-0.5 block text-xs text-slate-400">{subtopic.description}</span>
                      )}
                    </span>
                    <span className="shrink-0 text-xs font-medium text-slate-400">{subtopic.cards.length} cards →</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
