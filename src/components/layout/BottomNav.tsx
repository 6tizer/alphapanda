import { motion } from 'framer-motion'
import { Flame, Sparkles, User2, Settings } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useAppStore } from '../../store/useAppStore'
import { cn } from '../../lib/utils'
import type { Tab } from '../../types'

export function BottomNav() {
  const { t } = useTranslation('navigation')
  const { activeTab, setActiveTab } = useAppStore()

  const tabs: { id: Tab; label: string; icon: typeof Flame }[] = [
    { id: 'feed', label: t('feed'), icon: Flame },
    { id: 'create', label: t('create'), icon: Sparkles },
    { id: 'persona', label: t('persona'), icon: User2 },
    { id: 'profile', label: t('profile'), icon: Settings },
  ]

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 glass border-t"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="flex items-stretch h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 transition-colors"
            >
              <motion.div
                animate={isActive ? { scale: 1.15, y: -1 } : { scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                <Icon
                  size={22}
                  className={cn(
                    'transition-colors',
                    isActive ? 'text-[var(--accent-primary)]' : 'text-[var(--text-secondary)]'
                  )}
                />
              </motion.div>
              <span
                className={cn(
                  'text-[10px] font-medium transition-colors',
                  isActive ? 'text-[var(--accent-primary)]' : 'text-[var(--text-secondary)]'
                )}
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
