'use client'

import { useState, useEffect } from 'react'
import { VocabCard } from '@/lib/types'
import { isCardSaved, toggleSavedCard, markCardViewed } from '@/lib/storage'

interface FlashcardProps {
  card: VocabCard
  spanishFirst: boolean
  onSaveToggle?: (saved: boolean) => void
  showRemoveButton?: boolean
  onRemove?: () => void
}

export default function Flashcard({
  card,
  spanishFirst,
  onSaveToggle,
  showRemoveButton,
  onRemove
}: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  useEffect(() => {
    setIsFlipped(false)
    setIsSaved(isCardSaved(card.id))
    markCardViewed(card.id)
  }, [card.id])

  const handleFlip = () => {
    setIsFlipped(!isFlipped)
  }

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation()
    const newSaved = toggleSavedCard(card.id, card.category, card.type)
    setIsSaved(newSaved)
    onSaveToggle?.(newSaved)
  }

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation()
    onRemove?.()
  }

  const frontText = spanishFirst ? card.spanish : card.english
  const backText = spanishFirst ? card.english : card.spanish
  const frontLabel = spanishFirst ? 'Español' : 'English'
  const backLabel = spanishFirst ? 'English' : 'Español'

  return (
    <div
      className="card-flip w-full aspect-[3/4] max-w-sm mx-auto cursor-pointer select-none"
      onClick={handleFlip}
    >
      <div className={`card-flip-inner relative w-full h-full ${isFlipped ? 'flipped' : ''}`}>
        {/* Front of card */}
        <div className="card-front absolute inset-0 rounded-3xl bg-white dark:bg-incredibles-black shadow-xl border-4 border-incredibles-red dark:border-incredibles-red-light flex flex-col items-center justify-center p-6">
          <div className="absolute top-4 left-4">
            <span className="text-xs font-semibold text-incredibles-orange dark:text-incredibles-orange-light uppercase tracking-wider">
              {frontLabel}
            </span>
          </div>

          <div className="absolute top-4 right-4 flex gap-2">
            {showRemoveButton && (
              <button
                onClick={handleRemove}
                className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="Remove from saved"
              >
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
            <button
              onClick={handleSave}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
                isSaved
                  ? 'bg-incredibles-red text-white scale-110'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-400 hover:text-incredibles-red'
              }`}
              aria-label={isSaved ? 'Remove from favorites' : 'Add to favorites'}
            >
              <svg
                className="w-5 h-5"
                fill={isSaved ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>
          </div>

          <p className="text-3xl sm:text-4xl font-bold text-center text-incredibles-black dark:text-white leading-tight">
            {frontText}
          </p>

          <div className="absolute bottom-4 text-xs text-gray-400 dark:text-gray-500">
            Tap to flip
          </div>
        </div>

        {/* Back of card */}
        <div className="card-back absolute inset-0 rounded-3xl bg-gradient-to-br from-incredibles-red to-incredibles-orange shadow-xl flex flex-col items-center justify-center p-6">
          <div className="absolute top-4 left-4">
            <span className="text-xs font-semibold text-white/80 uppercase tracking-wider">
              {backLabel}
            </span>
          </div>

          <p className="text-3xl sm:text-4xl font-bold text-center text-white leading-tight text-shadow">
            {backText}
          </p>

          <div className="absolute bottom-4 text-xs text-white/60">
            Tap to flip back
          </div>
        </div>
      </div>
    </div>
  )
}
