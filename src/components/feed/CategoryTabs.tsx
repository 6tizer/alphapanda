import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import type { Category } from '../../types'
import { cn } from '../../lib/utils'

const categories: Category[] = ['All', 'DeFi', 'AI', 'NFT', 'Macro', 'Meme']

interface CategoryTabsProps {
  active: Category
  onChange: (cat: Category) => void
}

export function CategoryTabs({ active, onChange }: CategoryTabsProps) {
  const { t } = useTranslation('feed')

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={cn(
            'relative shrink-0 px-3 py-1.5 text-xs font-semibold rounded-full transition-colors',
            active === cat
              ? 'text-black'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          )}
        >
          {active === cat && (
            <motion.div
              layoutId="category-pill"
              className="absolute inset-0 rounded-full"
              style={{ backgroundColor: 'var(--accent-primary)' }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">
            {t(`categories.${cat}`, { defaultValue: cat })}
          </span>
        </button>
      ))}
    </div>
  )
}
