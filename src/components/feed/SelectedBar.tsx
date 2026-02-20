import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useAppStore } from '../../store/useAppStore'
import { useFeedStore } from '../../store/useFeedStore'
import { useCreateStore } from '../../store/useCreateStore'

export function SelectedBar() {
  const { t } = useTranslation('feed')
  const { t: tNav } = useTranslation('navigation')
  const { selectedIds, items, clearSelected } = useFeedStore()
  const { setActiveTab } = useAppStore()
  const { setMaterials, setStep } = useCreateStore()

  const count = selectedIds.size

  const handleCreate = () => {
    const selected = items.filter((item) => selectedIds.has(item.id))
    setMaterials(selected)
    setStep(1)
    setActiveTab('create')
  }

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:right-6 md:w-auto z-30 flex items-center gap-3 rounded-card px-4 py-3 shadow-2xl"
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1.5px solid var(--accent-primary)',
            boxShadow: '0 8px 32px rgba(0,255,163,0.15)',
          }}
        >
          <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            <span style={{ color: 'var(--accent-primary)' }}>{count}</span> {t('selected', { count })}
          </span>
          <button
            onClick={handleCreate}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-btn text-sm font-bold text-black transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          >
            <Sparkles size={14} />
            {tNav('create')}
          </button>
          <button
            onClick={clearSelected}
            className="p-1 rounded-full hover:bg-[var(--border)] transition-colors"
            style={{ color: 'var(--text-secondary)' }}
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
