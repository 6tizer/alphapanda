import { motion } from 'framer-motion'

function SkeletonLine({ width = '100%', height = 12 }: { width?: string; height?: number }) {
  return (
    <motion.div
      animate={{ opacity: [0.4, 0.8, 0.4] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      className="rounded-full"
      style={{ width, height, backgroundColor: 'var(--border)' }}
    />
  )
}

export function FeedSkeleton() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="rounded-card p-4 border-2 space-y-3"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <div className="flex gap-2">
            <SkeletonLine width="60px" height={20} />
            <SkeletonLine width="80px" height={20} />
          </div>
          <SkeletonLine width="85%" height={14} />
          <SkeletonLine width="70%" height={14} />
          <SkeletonLine width="90%" height={11} />
          <SkeletonLine width="75%" height={11} />
          <SkeletonLine width="40%" height={11} />
        </div>
      ))}
    </div>
  )
}
