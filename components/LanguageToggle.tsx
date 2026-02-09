'use client'

interface LanguageToggleProps {
  spanishFirst: boolean
  onChange: (spanishFirst: boolean) => void
}

export default function LanguageToggle({ spanishFirst, onChange }: LanguageToggleProps) {
  return (
    <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-full p-1">
      <button
        onClick={() => onChange(true)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
          spanishFirst
            ? 'bg-incredibles-red text-white shadow-md'
            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
        }`}
      >
        ES → EN
      </button>
      <button
        onClick={() => onChange(false)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
          !spanishFirst
            ? 'bg-incredibles-red text-white shadow-md'
            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
        }`}
      >
        EN → ES
      </button>
    </div>
  )
}
