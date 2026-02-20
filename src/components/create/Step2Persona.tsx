import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useCreateStore } from '../../store/useCreateStore'
import { usePersonaStore } from '../../store/usePersonaStore'
import { PersonaCard } from '../persona/PersonaCard'

export function Step2Persona() {
  const { t } = useTranslation('create')
  const { selectedPersonaIds, setSelectedPersonaIds, setStep } = useCreateStore()
  const { personas } = usePersonaStore()

  const toggle = (id: string) => {
    const isSelected = selectedPersonaIds.includes(id)
    if (isSelected) {
      setSelectedPersonaIds(selectedPersonaIds.filter((i) => i !== id))
    } else if (selectedPersonaIds.length < 3) {
      setSelectedPersonaIds([...selectedPersonaIds, id])
    } else {
      setSelectedPersonaIds([...selectedPersonaIds.slice(1), id])
    }
  }

  return (
    <div>
      <h2 className="text-base font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
        {t('step2.title')}
      </h2>
      <p className="text-xs mb-4" style={{ color: 'var(--text-secondary)' }}>
        {t('step2.description')}
      </p>

      {/* Compact persona grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
        {personas.map((persona) => (
          <PersonaCard
            key={persona.id}
            persona={persona}
            isSelected={selectedPersonaIds.includes(persona.id)}
            onToggle={toggle}
            compact
          />
        ))}
      </div>

      {/* Navigation */}
      <div className="flex gap-3">
        <button
          onClick={() => setStep(1)}
          className="flex-1 py-3 rounded-btn font-semibold text-sm flex items-center justify-center gap-2 border transition-colors hover:bg-[var(--border)]"
          style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
        >
          <ArrowLeft size={16} />
          {t('step2.back')}
        </button>
        <button
          onClick={() => setStep(3)}
          className="flex-1 py-3 rounded-btn font-bold text-sm flex items-center justify-center gap-2 text-black"
          style={{ backgroundColor: 'var(--accent-primary)' }}
        >
          {t('step2.generate')}
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}
