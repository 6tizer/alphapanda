import { motion } from 'framer-motion'

export function PandaLoader() {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
        className="relative w-16 h-16"
      >
        {/* Outer ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-transparent"
          style={{ borderTopColor: 'var(--accent-primary)', borderRightColor: 'var(--accent-primary)' }}
        />
        {/* Panda face simplified */}
        <div className="absolute inset-2 rounded-full flex items-center justify-center text-2xl">
          🐼
        </div>
      </motion.div>
      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-sm font-medium"
        style={{ color: 'var(--text-secondary)' }}
      >
        AlphaPanda is crafting your content...
      </motion.p>
    </div>
  )
}
