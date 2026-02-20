import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '../../lib/utils'

export function StepIndicator({ current }: { current: number }) {
  const { t } = useTranslation('create')

  const steps = [
    { n: 1, label: t('steps.materials') },
    { n: 2, label: t('steps.persona') },
    { n: 3, label: t('steps.generate') },
  ]

  return (
    <div className="flex items-center gap-0 mb-6">
      {steps.map((step, i) => {
        const isDone = current > step.n
        const isActive = current === step.n
        return (
          <div key={step.n} className="flex items-center">
            <div className="flex flex-col items-center">
              <motion.div
                animate={{
                  backgroundColor: isDone
                    ? 'var(--accent-primary)'
                    : isActive
                    ? 'var(--accent-primary)'
                    : 'var(--border)',
                  scale: isActive ? 1.15 : 1,
                }}
                transition={{ duration: 0.2 }}
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ color: isActive || isDone ? '#000' : 'var(--text-secondary)' }}
              >
                {isDone ? <Check size={14} strokeWidth={3} /> : step.n}
              </motion.div>
              <span
                className={cn(
                  'text-[10px] font-medium mt-1 whitespace-nowrap',
                  isActive ? 'text-[var(--accent-primary)]' : 'text-[var(--text-secondary)]'
                )}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className="w-12 md:w-20 h-0.5 mb-4 mx-1"
                style={{
                  backgroundColor: current > step.n ? 'var(--accent-primary)' : 'var(--border)',
                }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
