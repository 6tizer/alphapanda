import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import type { LanguageFilter } from '../../types'
import { cn } from '../../lib/utils'

interface LanguageFilterProps {
  active: LanguageFilter
  onChange: (lang: LanguageFilter) => void
}

type LanguageOption = {
  value: LanguageFilter
  label: string
}

export function LanguageFilter({ active, onChange }: LanguageFilterProps) {
  const { t } = useTranslation('feed')

  const options: LanguageOption[] = [
    { value: 'all', label: t('languageFilter.all') },
    { value: 'zh', label: t('languageFilter.zh') },
    { value: 'en', label: t('languageFilter.en') },
  ]

  return (
    <div className="flex items-center gap-3">
      <span 
        className="text-xs font-medium whitespace-nowrap"
        style={{ color: 'var(--text-secondary)' }}
      >
        {t('languageFilter.label')}
      </span>
      <div className="flex gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={cn(
              'relative px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-200',
              active === option.value
                ? 'text-black'
                : 'hover:opacity-80'
            )}
            style={{
              backgroundColor: active === option.value 
                ? '#00FFA3' 
                : 'var(--bg-card)',
              color: active === option.value 
                ? '#000' 
                : 'var(--text-secondary)',
              border: active === option.value 
                ? '1px solid #00FFA3' 
                : '1px solid var(--border)',
            }}
          >
            {active === option.value && (
              <motion.div
                layoutId="language-filter-pill"
                className="absolute inset-0 rounded-full -z-10"
                style={{ backgroundColor: '#00FFA3' }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}