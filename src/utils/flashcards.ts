import type { Flashcard, FlashcardTopic } from '../types'

export function countTopicCards(topic: FlashcardTopic): number {
  return topic.subtopics.reduce((total, subtopic) => total + subtopic.cards.length, 0)
}

export function shuffle<T>(items: T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export interface FlashcardDeck {
  title: string
  cards: Flashcard[]
}
