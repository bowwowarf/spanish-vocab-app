'use client'

import Link from 'next/link'
import Navigation from '@/components/Navigation'
import { useEffect, useState } from 'react'
import { getSavedCards } from '@/lib/storage'

export default function Home() {
  const [savedCount, setSavedCount] = useState(0)

  useEffect(() => {
    setSavedCount(getSavedCards().length)
  }, [])

  return (
    <div className="min-h-screen">
      <Navigation title="Spanish Flashcards" />

      <div className="max-w-lg mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-incredibles-red to-incredibles-orange mb-4 shadow-lg">
            <span className="text-4xl">🇪🇸</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">Learn Spanish</h2>
          <p className="text-gray-600 dark:text-gray-400">
            2000 nouns + 300 idioms
          </p>
        </div>

        {/* Main Menu */}
        <div className="space-y-4">
          {/* Nouns Card */}
          <Link href="/nouns">
            <div className="group relative bg-white dark:bg-incredibles-black rounded-3xl p-6 shadow-xl border-2 border-transparent hover:border-incredibles-red transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-incredibles-red to-incredibles-orange flex items-center justify-center shadow-md">
                  <span className="text-2xl">📚</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold">Nouns</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    2000 words in 23 categories
                  </p>
                </div>
                <svg className="w-6 h-6 text-gray-400 group-hover:text-incredibles-red transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          {/* Idioms Card */}
          <Link href="/idioms">
            <div className="group relative bg-white dark:bg-incredibles-black rounded-3xl p-6 shadow-xl border-2 border-transparent hover:border-incredibles-orange transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-incredibles-orange to-incredibles-gold flex items-center justify-center shadow-md">
                  <span className="text-2xl">💬</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold">Idioms</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    300 common expressions
                  </p>
                </div>
                <svg className="w-6 h-6 text-gray-400 group-hover:text-incredibles-orange transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          {/* Saved Cards */}
          <Link href="/saved">
            <div className="group relative bg-white dark:bg-incredibles-black rounded-3xl p-6 shadow-xl border-2 border-transparent hover:border-incredibles-red-light transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-incredibles-red flex items-center justify-center shadow-md">
                  <span className="text-2xl">❤️</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold">Saved Cards</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {savedCount === 0 ? 'No cards saved yet' : `${savedCount} card${savedCount === 1 ? '' : 's'} saved`}
                  </p>
                </div>
                <svg className="w-6 h-6 text-gray-400 group-hover:text-pink-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        </div>

        {/* Stats Footer */}
        <div className="mt-10 grid grid-cols-3 gap-4 text-center">
          <div className="bg-white dark:bg-incredibles-black rounded-2xl p-4 shadow-lg">
            <p className="text-2xl font-bold text-incredibles-red">2000</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Nouns</p>
          </div>
          <div className="bg-white dark:bg-incredibles-black rounded-2xl p-4 shadow-lg">
            <p className="text-2xl font-bold text-incredibles-orange">300</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Idioms</p>
          </div>
          <div className="bg-white dark:bg-incredibles-black rounded-2xl p-4 shadow-lg">
            <p className="text-2xl font-bold text-incredibles-gold">23</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Categories</p>
          </div>
        </div>

        {/* Tip */}
        <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>Tap cards to flip • ❤️ to save for later</p>
        </div>
      </div>
    </div>
  )
}
