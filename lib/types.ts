export interface VocabCard {
  id: string
  spanish: string
  english: string
  category: string
  type: 'noun' | 'idiom'
}

export interface Category {
  id: string
  name: string
  icon: string
  count: number
}

export interface SavedCard {
  cardId: string
  category: string
  type: 'noun' | 'idiom'
  savedAt: number
}

export interface UserProgress {
  viewedCards: string[]
  learnedCards: string[]
  savedCards: SavedCard[]
  spanishFirst: boolean
  lastCategory?: string
}
