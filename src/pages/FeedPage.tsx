import { useState, useEffect, useMemo } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useFeedStore } from '../store/useFeedStore'
import { CategoryTabs } from '../components/feed/CategoryTabs'
import { LanguageFilter } from '../components/feed/LanguageFilter'
import { FeedCard } from '../components/feed/FeedCard'
import { FeedSkeleton } from '../components/feed/FeedSkeleton'
import { SelectedBar } from '../components/feed/SelectedBar'
import type { Category } from '../types'

export function FeedPage() {
  const { t } = useTranslation('feed')
  const { items, selectedIds, activeCategory, activeLanguage, toggleSelect, setCategory, setLanguage } = useFeedStore()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  // 筛选逻辑：先按 Category 筛选，再按 Language 筛选
  const filtered = useMemo(() => {
    // 第一步：按 Category 筛选
    const byCategory =
      activeCategory === 'All'
        ? items
        : items.filter((item) => item.category === activeCategory)
    
    // 第二步：按 Language 筛选
    const byLanguage =
      activeLanguage === 'all'
        ? byCategory
        : byCategory.filter((item) => item.language === activeLanguage)
    
    return byLanguage
  }, [items, activeCategory, activeLanguage])

  // 按热度排序
  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => b.heatScore - a.heatScore)
  }, [filtered])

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
      <div className="mb-3">
        <CategoryTabs
          active={activeCategory as Category}
          onChange={(cat) => setCategory(cat)}
        />
      </div>

      {/* Language Filter */}
      <div className="mb-4">
        <LanguageFilter
          active={activeLanguage}
          onChange={(lang) => setLanguage(lang)}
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