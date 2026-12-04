import type { ReactNode } from 'react'

export type BadgeTone = 'neutral' | 'accent' | 'highlight' | 'success' | 'danger'

const TONES: Record<BadgeTone, string> = {
  neutral: 'border-line bg-surface-2 text-mute',
  accent: 'border-accent/60 bg-surface-2 text-accent',
  highlight: 'border-highlight/60 bg-surface-2 text-highlight',
  success: 'border-success/60 bg-surface-2 text-success',
  danger: 'border-danger/60 bg-surface-2 text-danger',
}

type BadgeProps = {
  tone?: BadgeTone
  children: ReactNode
  className?: string
}

/** 2px corners per DESIGN.md. Text-only labels, never the only signal. */
export default function Badge({ tone = 'neutral', children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-badge border px-2 py-0.5 text-[13px] leading-5 font-medium ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
