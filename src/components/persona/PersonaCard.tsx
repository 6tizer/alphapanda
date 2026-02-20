import { motion } from 'framer-motion'
import { Check, Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { Persona } from '../../types'
import { cn } from '../../lib/utils'

interface PersonaCardProps {
  persona: Persona
  isSelected: boolean
  onToggle: (id: string) => void
  compact?: boolean
}

export function PersonaCard({ persona, isSelected, onToggle, compact = false }: PersonaCardProps) {
  const { t, i18n } = useTranslation('persona')
  const isZh = i18n.language === 'zh'

  // Get localized persona data
  const personaKey = persona.id.replace('persona-', '')
  const localizedName = t(`personas.${personaKey}.name`, { defaultValue: persona.name })
  const localizedTitle = t(`personas.${personaKey}.title`, { defaultValue: persona.title })
  const localizedDescription = t(`personas.${personaKey}.description`, { defaultValue: persona.description })
  const localizedSample = t(`personas.${personaKey}.sample`, { defaultValue: persona.sampleOutput })
  const localizedTags = isZh
    ? t(`personas.${personaKey}.tags`, { defaultValue: persona.tags.join(',') }).split(',')
    : persona.tags

  return (
    <motion.div
      layout
      whileHover={{ y: -2, transition: { duration: 0.18 } }}
      onClick={() => onToggle(persona.id)}
      className={cn(
        'relative rounded-card border-2 cursor-pointer transition-all duration-200',
        compact ? 'p-3' : 'p-4'
      )}
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: isSelected ? persona.accentColor : 'var(--border)',
        boxShadow: isSelected
          ? `0 0 0 1px ${persona.accentColor}44, 0 4px 16px ${persona.accentColor}20`
          : '0 1px 4px rgba(0,0,0,0.06)',
      }}
    >
      {/* Selected badge */}
      <motion.div
        initial={false}
        animate={isSelected ? { scale: 1, opacity: 1 } : { scale: 0.4, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center"
        style={{ backgroundColor: persona.accentColor }}
      >
        <Check size={11} color="#000" strokeWidth={3} />
      </motion.div>

      {/* Avatar + Name */}
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 text-black"
          style={{ backgroundColor: persona.accentColor }}
        >
          {persona.avatarInitials}
        </div>
        <div>
          <div className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
            {localizedName}
          </div>
          <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            {localizedTitle}
          </div>
        </div>
      </div>

      {!compact && (
        <>
          {/* Description */}
          <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
            {localizedDescription}
          </p>

          {/* Sample output */}
          <div
            className="text-xs p-3 rounded-input leading-relaxed mb-3 italic"
            style={{
              backgroundColor: 'var(--bg-primary)',
              color: 'var(--text-secondary)',
              borderLeft: `3px solid ${persona.accentColor}`,
            }}
          >
            {localizedSample}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {localizedTags.map((tag: string) => (
              <span
                key={tag}
                className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                style={{
                  backgroundColor: `${persona.accentColor}20`,
                  color: persona.accentColor,
                }}
              >
                {tag.trim()}
              </span>
            ))}
          </div>
        </>
      )}
    </motion.div>
  )
}

export function CustomPersonaCard({
  value,
  onChange,
  onAdd,
}: {
  value: string
  onChange: (v: string) => void
  onAdd: () => void
}) {
  const { t } = useTranslation('persona')

  return (
    <div
      className="rounded-card border-2 border-dashed p-4 flex flex-col items-center justify-center gap-3 min-h-[120px]"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="text-center">
        <div className="font-semibold text-sm mb-0.5" style={{ color: 'var(--text-primary)' }}>
          {t('customKOL.title')}
        </div>
        <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
          {t('customKOL.description')}
        </div>
      </div>
      <div className="flex w-full gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t('customKOL.placeholder')}
          className="flex-1 text-sm px-3 py-2 rounded-input border focus:outline-none focus:border-[var(--accent-primary)] transition-colors bg-transparent"
          style={{
            borderColor: 'var(--border)',
            color: 'var(--text-primary)',
          }}
          onClick={(e) => e.stopPropagation()}
        />
        <button
          onClick={(e) => { e.stopPropagation(); onAdd() }}
          className="px-3 py-2 rounded-btn text-sm font-semibold transition-opacity hover:opacity-80 text-black"
          style={{ backgroundColor: 'var(--accent-primary)' }}
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  )
}
