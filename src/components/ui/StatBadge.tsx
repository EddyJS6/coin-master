import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface StatBadgeProps {
  icon: ReactNode
  label: string
  value: string
  tone: string
  detail?: string
}

export default function StatBadge({ icon, label, value, tone, detail }: StatBadgeProps) {
  return (
    <motion.div className={`stat-badge ${tone}`} whileHover={{ y: -3, scale: 1.02 }}>
      <span className="stat-icon">{icon}</span>
      <div>
        <dt>{label}</dt>
        <dd>{value}</dd>
        {detail ? <span className="stat-detail">{detail}</span> : null}
      </div>
    </motion.div>
  )
}
