import { motion } from 'framer-motion'
import { Sun, Moon, Monitor } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useAppStore } from '../../store/useAppStore'
import { useTheme } from '../../hooks/useTheme'
import { PandaLogo } from './PandaLogo'
import { LanguageSwitcher } from './LanguageSwitcher'
import { cn } from '../../lib/utils'
import type { Tab, Theme } from '../../types'

const themeIcons: { value: Theme; icon: typeof Sun }[] = [
  { value: 'light', icon: Sun },
  { value: 'dark', icon: Moon },
  { value: 'system', icon: Monitor },
]

export function TopNav() {
  const { t } = useTranslation('navigation')
  const { activeTab, setActiveTab } = useAppStore()
  const { theme, setTheme } = useTheme()

  const tabs: { id: Tab; label: string }[] = [
    { id: 'feed', label: t('feed') },
    { id: 'create', label: t('create') },
    { id: 'persona', label: t('persona') },
    { id: 'profile', label: t('profile') },
  ]

  const cycleTheme = () => {
    const order: Theme[] = ['system', 'dark', 'light']
    const next = order[(order.indexOf(theme) + 1) % order.length]
    setTheme(next)
  }

  const ThemeIcon = themeIcons.find((t) => t.value === theme)?.icon || Monitor

  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div style={{ color: 'var(--text-primary)' }}>
            <PandaLogo size={28} />
          </div>
          <span className="font-bold text-lg tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Alpha<span style={{ color: 'var(--accent-primary)' }}>Panda</span>
          </span>
        </div>

        {/* Desktop Tabs */}
        <nav className="hidden md:flex items-center gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'relative px-4 py-1.5 text-sm font-medium rounded-btn transition-colors',
                activeTab === tab.id
                  ? 'text-[var(--accent-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute inset-0 rounded-btn"
                  style={{ backgroundColor: 'var(--accent-primary)', opacity: 0.1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Theme Toggle + Language Switcher */}
        <div className="flex items-center gap-1">
          <LanguageSwitcher />
          <button
            onClick={cycleTheme}
            className="p-2 rounded-btn transition-colors hover:bg-[var(--border)]"
            title={`Theme: ${theme}`}
            style={{ color: 'var(--text-secondary)' }}
          >
            <ThemeIcon size={18} />
          </button>
        </div>
      </div>
    </header>
  )
}
