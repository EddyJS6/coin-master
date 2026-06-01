import { motion } from 'framer-motion'

interface ProgressBarProps {
  value: number
  max: number
  label: string
  className?: string
}

export default function ProgressBar({ value, max, label, className = '' }: ProgressBarProps) {
  const percent = max <= 0 ? 0 : Math.min(100, (value / max) * 100)

  return (
    <div className={`progress-shell ${className}`} aria-label={label}>
      <motion.span
        initial={false}
        animate={{ width: `${percent}%` }}
        transition={{ type: 'spring', stiffness: 160, damping: 24 }}
      />
    </div>
  )
}
