'use client'

import Navigation from '@/components/Navigation'
import CategoryCard from '@/components/CategoryCard'
import { categories } from '@/lib/categories'
import { useEffect, useState } from 'react'
import { getProgress } from '@/lib/storage'

export default function NounsPage() {
  const [categoryProgress, setCategoryProgress] = useState<Record<string, number>>({})

  useEffect(() => {
    const progress = getProgress()
    const progressMap: Record<string, number> = {}

    categories.forEach(cat => {
      const catCards = progress.viewedCards.filter(id => id.startsWith(`noun-${cat.id}-`))
      progressMap[cat.id] = catCards.length / cat.count
    })

    setCategoryProgress(progressMap)
  }, [])

  return (
    <div className="min-h-screen">
      <Navigation title="Noun Categories" backHref="/" />

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-1">Choose a Category</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            2000 nouns across 23 categories
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 gap-3">
          {categories.map(category => (
            <CategoryCard
              key={category.id}
              category={category}
              progress={categoryProgress[category.id] || 0}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
