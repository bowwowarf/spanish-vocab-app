'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import Navigation from '@/components/Navigation'
import Flashcard from '@/components/Flashcard'
import ProgressBar from '@/components/ProgressBar'
import LanguageToggle from '@/components/LanguageToggle'
import { getCategoryById } from '@/lib/categories'
import { VocabCard } from '@/lib/types'
import { isSpanishFirst, setSpanishFirst } from '@/lib/storage'

// Import all noun data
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

const dataMap: Record<string, VocabCard[]> = {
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

export default function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [spanishFirst, setSpanishFirstState] = useState(true)
  const [isShuffled, setIsShuffled] = useState(false)
  const [cards, setCards] = useState<VocabCard[]>([])

  const category = getCategoryById(resolvedParams.category)
  const originalCards = dataMap[resolvedParams.category] || []

  useEffect(() => {
    setSpanishFirstState(isSpanishFirst())
    setCards(originalCards)
  }, [])

  useEffect(() => {
    setCards(originalCards)
  }, [resolvedParams.category])

  if (!category || cards.length === 0) {
    return (
      <div className="min-h-screen">
        <Navigation title="Category Not Found" backHref="/nouns" />
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <p className="text-gray-500">This category doesn&apos;t exist or has no cards.</p>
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
      <Navigation title={`${category.icon} ${category.name}`} backHref="/nouns" />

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
            className="flex-1 py-4 rounded-2xl font-semibold transition-all bg-gradient-to-r from-incredibles-red to-incredibles-orange text-white disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg active:scale-[0.98]"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  )
}
