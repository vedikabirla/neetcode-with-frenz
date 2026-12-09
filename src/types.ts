export interface Problem {
  slug: string
  name: string
  category: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  neetcodeUrl: string
  leetcodeUrl: string
}

export interface Participant {
  name: string
  /** Omit along with repo until this person's GitHub info is known. */
  githubUsername?: string
  repo?: string
  /** Path within the repo where solutions live, e.g. "Data Structures & Algorithms" */
  solutionDir?: string
}

export function isParticipantConfigured(
  participant: Participant,
): participant is Participant & { githubUsername: string; repo: string } {
  return Boolean(participant.githubUsername && participant.repo)
}

export type WeeklyCategory = 'Algorithm' | 'System Design' | 'Behavioral' | 'Meeting'

export interface Link {
  label: string
  url: string
  description?: string
}

export type WeeklyLink = Link

export interface WeeklyAssignment {
  /** Stable within a week, including when the assignment is edited. */
  id: string
  date: string
  title: string
  instructions: string
  category: WeeklyCategory
  duration: string
  required: boolean
  participantNames?: string[]
  resources?: WeeklyLink[]
  submissionLink?: WeeklyLink
  submissionLabel?: string
}

export interface WeeklyWeek {
  label: string
  /** Local calendar date in YYYY-MM-DD format, starting on a Monday. */
  startDate: string
  restDays?: Record<string, string>
  systemDesignTopic?: string
  assignments: WeeklyAssignment[]
}

export interface AssignmentProgress {
  completed?: boolean
  submissionUrl?: string
}

/** Week start → assignment ID → participant name. */
export type WeeklyProgress = Record<string, Record<string, Record<string, AssignmentProgress>>>

export interface Flashcard {
  /** Stable within a subtopic, including when the card's content is edited. */
  id: string
  question: string
  answer: string
  /** Deeper explanation shown behind an expandable toggle once the card is flipped. */
  explanation?: string
  examples?: string[]
  references?: Link[]
}

export interface FlashcardSubtopic {
  /** Stable within a topic. */
  id: string
  title: string
  description?: string
  cards: Flashcard[]
}

export interface FlashcardTopic {
  /** Stable across the whole flashcard collection. */
  id: string
  title: string
  description?: string
  subtopics: FlashcardSubtopic[]
}

export interface Podcast {
  /** Stable across the whole podcast collection. */
  id: string
  title: string
  description?: string
  source: string
  url: string
  /** Human-readable runtime, e.g. "46:01". */
  duration?: string
  /** Only set when the source allows iframe embedding (e.g. Spotify, YouTube) — most share links (e.g. NotebookLM) don't. */
  embedUrl?: string
}
