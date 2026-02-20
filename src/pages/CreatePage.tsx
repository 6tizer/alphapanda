import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useCreateStore } from '../store/useCreateStore'
import { StepIndicator } from '../components/create/StepIndicator'
import { Step1Materials } from '../components/create/Step1Materials'
import { Step2Persona } from '../components/create/Step2Persona'
import { Step3Generate } from '../components/create/Step3Generate'

const stepComponents = {
  1: Step1Materials,
  2: Step2Persona,
  3: Step3Generate,
}

export function CreatePage() {
  const { t } = useTranslation('create')
  const { step } = useCreateStore()

  const StepComponent = stepComponents[step]

  return (
    <div className="max-w-2xl mx-auto px-4 py-4">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-xl font-bold mb-0.5" style={{ color: 'var(--text-primary)' }}>
          {t('title')}
        </h1>
        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
          {t('subtitle')}
        </p>
      </div>

      {/* Step indicator */}
      <StepIndicator current={step} />

      {/* Step content */}
      <div
        className="rounded-card border p-5"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.2 }}
          >
            <StepComponent />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
