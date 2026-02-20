import { useTranslation } from 'react-i18next'
import { usePersonaStore } from '../store/usePersonaStore'
import { PersonaCard, CustomPersonaCard } from '../components/persona/PersonaCard'

export function PersonaPage() {
  const { t } = useTranslation('persona')
  const { personas, selectedIds, customHandle, toggleSelect, setCustomHandle } = usePersonaStore()

  const handleAddCustom = () => {
    if (!customHandle.trim()) return
    alert(t('customKOL.comingSoon', { handle: customHandle }))
  }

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

      {/* Selected count */}
      {selectedIds.length > 0 && (
        <div
          className="mb-4 px-3 py-2 rounded-input text-sm"
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1.5px solid var(--accent-primary)',
            color: 'var(--text-primary)',
          }}
        >
          <span style={{ color: 'var(--accent-primary)' }}>{selectedIds.length}/3</span>{' '}
          {t('selected', { count: selectedIds.length, suffix: selectedIds.length > 1 ? 's' : '' })}
          {selectedIds.length === 3 && (
            <span className="ml-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
              {t('maxReached')}
            </span>
          )}
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {personas.map((persona) => (
          <PersonaCard
            key={persona.id}
            persona={persona}
            isSelected={selectedIds.includes(persona.id)}
            onToggle={toggleSelect}
          />
        ))}

        {/* Custom KOL card */}
        <CustomPersonaCard
          value={customHandle}
          onChange={setCustomHandle}
          onAdd={handleAddCustom}
        />
      </div>
    </div>
  )
}
