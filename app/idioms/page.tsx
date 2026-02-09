'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import Flashcard from '@/components/Flashcard'
import ProgressBar from '@/components/ProgressBar'
import LanguageToggle from '@/components/LanguageToggle'
import { VocabCard } from '@/lib/types'
import { isSpanishFirst, setSpanishFirst } from '@/lib/storage'
import idiomsData from '@/data/idioms.json'

export default function IdiomsPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [spanishFirst, setSpanishFirstState] = useState(true)
  const [isShuffled, setIsShuffled] = useState(false)
  const [cards, setCards] = useState<VocabCard[]>([])

  useEffect(() => {
    setSpanishFirstState(isSpanishFirst())
    setCards(idiomsData as VocabCard[])
  }, [])

  if (cards.length === 0) {
    return (
      <div className="min-h-screen">
        <Navigation title="Idioms" backHref="/" />
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="text-6xl mb-4">💬</div>
          <p className="text-gray-500">Loading idioms...</p>
        </div>
      </div>
    )
  }

  const handleNext = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const handleShuffle = () => {
    const shuffled = [...cards].sort(() => Math.random() - 0.5)
    setCards(shuffled)
    setCurrentIndex(0)
    setIsShuffled(true)
  }

  const handleLanguageChange = (spanish: boolean) => {
    setSpanishFirstState(spanish)
    setSpanishFirst(spanish)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation title="💬 Idioms" backHref="/" />

      <div className="flex-1 max-w-lg mx-auto w-full px-4 py-6 flex flex-col">
        {/* Controls */}
        <div className="flex items-center justify-between mb-4">
          <LanguageToggle spanishFirst={spanishFirst} onChange={handleLanguageChange} />
          <button
            onClick={handleShuffle}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              isShuffled
                ? 'bg-incredibles-orange text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            🔀 Shuffle
          </button>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <ProgressBar current={currentIndex + 1} total={cards.length} />
        </div>

        {/* Flashcard */}
        <div className="flex-1 flex items-center justify-center py-4">
          <Flashcard
            card={cards[currentIndex]}
            spanishFirst={spanishFirst}
          />
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between gap-4 mt-6">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="flex-1 py-4 rounded-2xl font-semibold transition-all bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-200 dark:hover:bg-gray-700 active:scale-[0.98]"
          >
            ← Previous
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex === cards.length - 1}
            className="flex-1 py-4 rounded-2xl font-semibold transition-all bg-gradient-to-r from-incredibles-orange to-incredibles-gold text-white disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg active:scale-[0.98]"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  )
}
