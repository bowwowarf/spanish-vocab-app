'use client'

import { UserProgress, SavedCard } from './types'

const STORAGE_KEY = 'spanish-vocab-progress'

const defaultProgress: UserProgress = {
  viewedCards: [],
  learnedCards: [],
  savedCards: [],
  spanishFirst: true,
}

export function getProgress(): UserProgress {
  if (typeof window === 'undefined') return defaultProgress

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return { ...defaultProgress, ...JSON.parse(stored) }
    }
  } catch (e) {
    console.error('Error reading progress:', e)
  }
  return defaultProgress
}

export function saveProgress(progress: Partial<UserProgress>): void {
  if (typeof window === 'undefined') return

  try {
    const current = getProgress()
    const updated = { ...current, ...progress }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch (e) {
    console.error('Error saving progress:', e)
  }
}

export function markCardViewed(cardId: string): void {
  const progress = getProgress()
  if (!progress.viewedCards.includes(cardId)) {
    saveProgress({ viewedCards: [...progress.viewedCards, cardId] })
  }
}

export function markCardLearned(cardId: string): void {
  const progress = getProgress()
  if (!progress.learnedCards.includes(cardId)) {
    saveProgress({ learnedCards: [...progress.learnedCards, cardId] })
  }
}

export function toggleSavedCard(cardId: string, category: string, type: 'noun' | 'idiom'): boolean {
  const progress = getProgress()
  const existingIndex = progress.savedCards.findIndex(s => s.cardId === cardId)

  if (existingIndex >= 0) {
    const newSaved = progress.savedCards.filter(s => s.cardId !== cardId)
    saveProgress({ savedCards: newSaved })
    return false
  } else {
    const newSaved: SavedCard = { cardId, category, type, savedAt: Date.now() }
    saveProgress({ savedCards: [...progress.savedCards, newSaved] })
    return true
  }
}

export function isCardSaved(cardId: string): boolean {
  const progress = getProgress()
  return progress.savedCards.some(s => s.cardId === cardId)
}

export function getSavedCards(): SavedCard[] {
  return getProgress().savedCards
}

export function removeSavedCard(cardId: string): void {
  const progress = getProgress()
  saveProgress({ savedCards: progress.savedCards.filter(s => s.cardId !== cardId) })
}

export function setSpanishFirst(value: boolean): void {
  saveProgress({ spanishFirst: value })
}

export function isSpanishFirst(): boolean {
  return getProgress().spanishFirst
}

export function resetProgress(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEY)
}
