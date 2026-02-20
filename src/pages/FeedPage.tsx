import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useFeedStore } from '../store/useFeedStore'
import { CategoryTabs } from '../components/feed/CategoryTabs'
import { FeedCard } from '../components/feed/FeedCard'
import { FeedSkeleton } from '../components/feed/FeedSkeleton'
import { SelectedBar } from '../components/feed/SelectedBar'
import type { Category } from '../types'

export function FeedPage() {
  const { t } = useTranslation('feed')
  const { items, selectedIds, activeCategory, toggleSelect, setCategory } = useFeedStore()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  const filtered =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory)

  const sorted = [...filtered].sort((a, b) => b.heatScore - a.heatScore)

  return (
    <div className="max-w-6xl mx-auto px-4 py-4">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-xl font-bold mb-0.5" style={{ color: 'var(--text-primary)' }}>
          {t('title')}
        </h1>
        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
          {t('subtitle')}
        </p>
      </div>

      {/* Category Tabs */}
      <div className="mb-4">
        <CategoryTabs
          active={activeCategory as Category}
          onChange={(cat) => setCategory(cat)}
        />
      </div>

      {/* Feed Grid */}
      {isLoading ? (
        <FeedSkeleton />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          <AnimatePresence mode="popLayout">
            {sorted.map((item) => (
              <FeedCard
                key={item.id}
                item={item}
                isSelected={selectedIds.has(item.id)}
                onToggle={toggleSelect}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Selected floating bar */}
      <SelectedBar />
    </div>
  )
}
