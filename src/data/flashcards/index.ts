import type { FlashcardTopic } from '../../types'
import acidTransactions from './acid-transactions.json'
import sqlVsNosql from './sql-vs-nosql.json'

// Add future topics by creating a new JSON file next to these and listing it here —
// the viewer and topic list don't need to change.
export const flashcardTopics: FlashcardTopic[] = [sqlVsNosql, acidTransactions]
