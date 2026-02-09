'use client'

import Link from 'next/link'
import { Category } from '@/lib/types'

interface CategoryCardProps {
  category: Category
  progress?: number
}

export default function CategoryCard({ category, progress = 0 }: CategoryCardProps) {
  const progressPercent = Math.round(progress * 100)

  return (
    <Link href={`/nouns/${category.id}`}>
      <div className="group relative bg-white dark:bg-incredibles-black rounded-2xl p-4 shadow-lg border-2 border-transparent hover:border-incredibles-red dark:hover:border-incredibles-red-light transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]">
        <div className="flex items-center gap-3">
          <div className="text-3xl">{category.icon}</div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm truncate">{category.name}</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">{category.count} words</p>
          </div>
        </div>

        {progress > 0 && (
          <div className="mt-3">
            <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-incredibles-red to-incredibles-orange rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-[10px] text-gray-400 mt-1">{progressPercent}% complete</p>
          </div>
        )}

        <div className="absolute top-1/2 right-3 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
          <svg className="w-5 h-5 text-incredibles-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  )
}
