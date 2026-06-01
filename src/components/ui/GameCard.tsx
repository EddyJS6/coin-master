import { motion } from 'framer-motion'
import type { ComponentPropsWithoutRef } from 'react'

interface GameCardProps extends ComponentPropsWithoutRef<typeof motion.section> {
  variant?: 'default' | 'hero' | 'event' | 'quest' | 'treasure'
}

export default function GameCard({
  children,
  className = '',
  variant = 'default',
  ...props
}: GameCardProps) {
  return (
    <motion.section
      className={`game-card game-card-${variant} ${className}`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      {...props}
    >
      {children}
    </motion.section>
  )
}
