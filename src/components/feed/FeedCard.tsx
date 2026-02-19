import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import type { FeedItem } from '../../types'
import { cn } from '../../lib/utils'

interface FeedCardProps {
  item: FeedItem
  isSelected: boolean
  onToggle: (id: string) => void
}

function HeatScore({ score }: { score: number }) {
  return (
    <span className="text-sm" title={`Heat score: ${score}/5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} style={{ opacity: i < score ? 1 : 0.2 }}>
          🔥
        </span>
      ))}
    </span>
  )
}

export function FeedCard({ item, isSelected, onToggle }: FeedCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      onClick={() => onToggle(item.id)}
      className={cn(
        'relative rounded-card p-4 cursor-pointer transition-all duration-200 select-none',
        'border-2'
      )}
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: isSelected ? 'var(--accent-primary)' : 'var(--border)',
        boxShadow: isSelected
          ? '0 0 0 1px var(--accent-primary), 0 4px 20px rgba(0,255,163,0.12)'
          : '0 1px 4px rgba(0,0,0,0.06)',
      }}
    >
      {/* Selected checkmark */}
      <motion.div
        initial={false}
        animate={isSelected ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center"
        style={{ backgroundColor: 'var(--accent-primary)' }}
      >
        <Check size={13} color="#000" strokeWidth={3} />
      </motion.div>

      {/* Category tag */}
      <div className="flex items-center gap-2 mb-2">
        <span
          className="text-xs font-semibold px-2 py-0.5 rounded-full"
          style={{
            backgroundColor: 'var(--accent-secondary)',
            color: '#fff',
            opacity: 0.9,
          }}
        >
          {item.category}
        </span>
        <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
          {item.source}
        </span>
        <span className="text-xs ml-auto" style={{ color: 'var(--text-secondary)' }}>
          {item.publishedAt}
        </span>
      </div>

      {/* Title */}
      <h3
        className="font-semibold text-sm mb-1.5 leading-snug pr-6"
        style={{ color: 'var(--text-primary)' }}
      >
        {item.title}
      </h3>

      {/* Summary */}
      <p className="text-xs leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
        {item.summary}
      </p>

      {/* Heat score */}
      <HeatScore score={item.heatScore} />
    </motion.div>
  )
}
