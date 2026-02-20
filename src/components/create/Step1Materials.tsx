import { motion } from 'framer-motion'
import { X, ArrowRight, Flame } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useCreateStore } from '../../store/useCreateStore'
import { useAppStore } from '../../store/useAppStore'

export function Step1Materials() {
  const { t } = useTranslation('create')
  const { materials, customText, removeMaterial, setCustomText, setStep } = useCreateStore()
  const { setActiveTab } = useAppStore()

  const hasContent = materials.length > 0 || customText.trim().length > 0

  return (
    <div>
      <h2 className="text-base font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
        {t('step1.title')}
      </h2>
      <p className="text-xs mb-4" style={{ color: 'var(--text-secondary)' }}>
        {t('step1.description')}
      </p>

      {/* Selected materials */}
      {materials.length > 0 ? (
        <div className="space-y-2 mb-4">
          {materials.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex items-start gap-3 p-3 rounded-input border"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
            >
              <Flame size={14} className="shrink-0 mt-0.5" style={{ color: 'var(--accent-primary)' }} />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                  {item.title}
                </div>
                <div className="text-xs truncate" style={{ color: 'var(--text-secondary)' }}>
                  {item.source} · {item.category}
                </div>
              </div>
              <button
                onClick={() => removeMaterial(item.id)}
                className="shrink-0 p-0.5 rounded hover:bg-[var(--border)]"
                style={{ color: 'var(--text-secondary)' }}
              >
                <X size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      ) : (
        <div
          className="mb-4 p-4 rounded-input border-2 border-dashed text-center"
          style={{ borderColor: 'var(--border)' }}
        >
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            {t('step1.noTopics')}{' '}
            <button
              onClick={() => setActiveTab('feed')}
              className="underline"
              style={{ color: 'var(--accent-primary)' }}
            >
              {t('step1.browseFeed')}
            </button>
          </p>
        </div>
      )}

      {/* Custom text input */}
      <div className="mb-4">
        <label className="text-xs font-semibold mb-1.5 block" style={{ color: 'var(--text-secondary)' }}>
          {t('step1.customContent')}
        </label>
        <textarea
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          placeholder={t('step1.placeholder')}
          rows={3}
          className="w-full text-sm px-3 py-2 rounded-input border focus:outline-none focus:border-[var(--accent-primary)] transition-colors bg-transparent resize-none"
          style={{
            borderColor: 'var(--border)',
            color: 'var(--text-primary)',
          }}
        />
      </div>

      {/* Next */}
      <button
        disabled={!hasContent}
        onClick={() => setStep(2)}
        className="w-full py-3 rounded-btn font-bold text-sm flex items-center justify-center gap-2 transition-opacity disabled:opacity-40 text-black"
        style={{ backgroundColor: 'var(--accent-primary)' }}
      >
        {t('step1.next')}
        <ArrowRight size={16} />
      </button>
    </div>
  )
}
