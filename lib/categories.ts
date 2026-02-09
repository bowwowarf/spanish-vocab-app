import { Category } from './types'

export const categories: Category[] = [
  { id: 'food', name: 'Food & Drinks', icon: '🍕', count: 150 },
  { id: 'restaurant', name: 'Restaurant', icon: '🍽️', count: 80 },
  { id: 'shopping', name: 'Shopping', icon: '🛍️', count: 100 },
  { id: 'travel', name: 'Travel', icon: '✈️', count: 120 },
  { id: 'business', name: 'Business', icon: '💼', count: 150 },
  { id: 'sports', name: 'Sports', icon: '⚽', count: 100 },
  { id: 'family', name: 'Family', icon: '👨‍👩‍👧', count: 80 },
  { id: 'home', name: 'Home', icon: '🏠', count: 120 },
  { id: 'clothing', name: 'Clothing', icon: '👕', count: 100 },
  { id: 'health', name: 'Health', icon: '🏥', count: 120 },
  { id: 'technology', name: 'Technology', icon: '💻', count: 80 },
  { id: 'nature', name: 'Nature', icon: '🌳', count: 100 },
  { id: 'animals', name: 'Animals', icon: '🐕', count: 100 },
  { id: 'emotions', name: 'Emotions', icon: '😊', count: 60 },
  { id: 'education', name: 'Education', icon: '📚', count: 100 },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬', count: 100 },
  { id: 'city', name: 'City & Places', icon: '🏙️', count: 100 },
  { id: 'time', name: 'Time', icon: '⏰', count: 60 },
  { id: 'kitchen', name: 'Kitchen', icon: '🍳', count: 80 },
  { id: 'bathroom', name: 'Bathroom', icon: '🚿', count: 50 },
  { id: 'office', name: 'Office', icon: '🖥️', count: 60 },
  { id: 'music', name: 'Music', icon: '🎵', count: 50 },
  { id: 'professions', name: 'Professions', icon: '👨‍⚕️', count: 80 },
]

export function getCategoryById(id: string): Category | undefined {
  return categories.find(c => c.id === id)
}
