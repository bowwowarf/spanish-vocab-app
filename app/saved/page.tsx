'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import Flashcard from '@/components/Flashcard'
import ProgressBar from '@/components/ProgressBar'
import LanguageToggle from '@/components/LanguageToggle'
import { VocabCard, SavedCard } from '@/lib/types'
import { getSavedCards, removeSavedCard, isSpanishFirst, setSpanishFirst } from '@/lib/storage'

// Import all data to look up saved cards
import foodData from '@/data/nouns/food.json'
import restaurantData from '@/data/nouns/restaurant.json'
import shoppingData from '@/data/nouns/shopping.json'
import travelData from '@/data/nouns/travel.json'
import businessData from '@/data/nouns/business.json'
import sportsData from '@/data/nouns/sports.json'
import familyData from '@/data/nouns/family.json'
import homeData from '@/data/nouns/home.json'
import clothingData from '@/data/nouns/clothing.json'
import healthData from '@/data/nouns/health.json'
import technologyData from '@/data/nouns/technology.json'
import natureData from '@/data/nouns/nature.json'
import animalsData from '@/data/nouns/animals.json'
import emotionsData from '@/data/nouns/emotions.json'
import educationData from '@/data/nouns/education.json'
import entertainmentData from '@/data/nouns/entertainment.json'
import cityData from '@/data/nouns/city.json'
import timeData from '@/data/nouns/time.json'
import kitchenData from '@/data/nouns/kitchen.json'
import bathroomData from '@/data/nouns/bathroom.json'
import officeData from '@/data/nouns/office.json'
import musicData from '@/data/nouns/music.json'
import professionsData from '@/data/nouns/professions.json'
import idiomsData from '@/data/idioms.json'

const allNounData: Record<string, VocabCard[]> = {
  food: foodData as VocabCard[],
  restaurant: restaurantData as VocabCard[],
  shopping: shoppingData as VocabCard[],
  travel: travelData as VocabCard[],
  business: businessData as VocabCard[],
  sports: sportsData as VocabCard[],
  family: familyData as VocabCard[],
  home: homeData as VocabCard[],
  clothing: clothingData as VocabCard[],
  health: healthData as VocabCard[],
  technology: technologyData as VocabCard[],
  nature: natureData as VocabCard[],
  animals: animalsData as VocabCard[],
  emotions: emotionsData as VocabCard[],
  education: educationData as VocabCard[],
  entertainment: entertainmentData as VocabCard[],
  city: cityData as VocabCard[],
  time: timeData as VocabCard[],
  kitchen: kitchenData as VocabCard[],
  bathroom: bathroomData as VocabCard[],
  office: officeData as VocabCard[],
  music: musicData as VocabCard[],
  professions: professionsData as VocabCard[],
}

function findCard(savedCard: SavedCard): VocabCard | undefined {
  if (savedCard.type === 'idiom') {
    return (idiomsData as VocabCard[]).find(c => c.id === savedCard.cardId)
  }
  const categoryCards = allNounData[savedCard.category]
  if (categoryCards) {
    return categoryCards.find(c => c.id === savedCard.cardId)
  }
  return undefined
}

export default function SavedPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [spanishFirst, setSpanishFirstState] = useState(true)
  const [cards, setCards] = useState<VocabCard[]>([])
  const [activeTab, setActiveTab] = useState<'all' | 'nouns' | 'idioms'>('all')

  const loadCards = () => {
    const saved = getSavedCards()
    const loadedCards: VocabCard[] = []

    saved.forEach(s => {
      const card = findCard(s)
      if (card) {
        loadedCards.push(card)
      }
    })

    return loadedCards
  }

  useEffect(() => {
    setSpanishFirstState(isSpanishFirst())
    setCards(loadCards())
  }, [])

  const filteredCards = cards.filter(card => {
    if (activeTab === 'all') return true
    if (activeTab === 'nouns') return card.type === 'noun'
    if (activeTab === 'idioms') return card.type === 'idiom'
    return true
  })

  const handleRemove = () => {
    if (filteredCards.length === 0) return

    const cardToRemove = filteredCards[currentIndex]
    removeSavedCard(cardToRemove.id)

    // Reload cards
    const newCards = loadCards()
    setCards(newCards)

    // Adjust index if needed
    if (currentIndex >= newCards.length) {
      setCurrentIndex(Math.max(0, newCards.length - 1))
    }
  }

  const handleNext = () => {
    if (currentIndex < filteredCards.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const handleLanguageChange = (spanish: boolean) => {
    setSpanishFirstState(spanish)
    setSpanishFirst(spanish)
  }

  const handleTabChange = (tab: 'all' | 'nouns' | 'idioms') => {
    setActiveTab(tab)
    setCurrentIndex(0)
  }

  // Empty state
  if (cards.length === 0) {
    return (
      <div className="min-h-screen">
        <Navigation title="Saved Cards" backHref="/" />
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="text-6xl mb-4">❤️</div>
          <h2 className="text-xl font-bold mb-2">No Saved Cards</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Tap the heart icon on any card to save it for later review.
          </p>
          <a
            href="/nouns"
            className="inline-block px-6 py-3 bg-gradient-to-r from-incredibles-red to-incredibles-orange text-white rounded-full font-semibold hover:shadow-lg transition-all"
          >
            Browse Nouns
          </a>
        </div>
      </div>
    )
  }

  // No cards in current filter
  if (filteredCards.length === 0) {
    return (
      <div className="min-h-screen">
        <Navigation title="Saved Cards" backHref="/" />
        <div className="max-w-lg mx-auto px-4 py-6">
          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            {(['all', 'nouns', 'idioms'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`flex-1 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-incredibles-red text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="py-20 text-center">
            <p className="text-gray-500">No {activeTab === 'all' ? '' : activeTab} saved yet.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation title="❤️ Saved Cards" backHref="/" />

      <div className="flex-1 max-w-lg mx-auto w-full px-4 py-6 flex flex-col">
        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          {(['all', 'nouns', 'idioms'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`flex-1 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === tab
                  ? 'bg-incredibles-red text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center mb-4">
          <LanguageToggle spanishFirst={spanishFirst} onChange={handleLanguageChange} />
        </div>

        {/* Progress */}
        <div className="mb-6">
          <ProgressBar current={currentIndex + 1} total={filteredCards.length} />
        </div>

        {/* Flashcard */}
        <div className="flex-1 flex items-center justify-center py-4">
          <Flashcard
            card={filteredCards[currentIndex]}
            spanishFirst={spanishFirst}
            showRemoveButton
            onRemove={handleRemove}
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
            disabled={currentIndex === filteredCards.length - 1}
            className="flex-1 py-4 rounded-2xl font-semibold transition-all bg-gradient-to-r from-pink-500 to-incredibles-red text-white disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg active:scale-[0.98]"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  )
}
