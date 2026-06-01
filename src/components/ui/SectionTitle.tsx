import type { ReactNode } from 'react'

interface SectionTitleProps {
  eyebrow: string
  title: string
  icon?: ReactNode
  aside?: ReactNode
}

export default function SectionTitle({ eyebrow, title, icon, aside }: SectionTitleProps) {
  return (
    <div className="section-heading">
      <div className="section-title">
        {icon ? <span className="section-icon">{icon}</span> : null}
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
      </div>
      {aside}
    </div>
  )
}
