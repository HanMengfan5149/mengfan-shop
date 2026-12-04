import type { ReactNode } from 'react'

type StepHeaderProps = {
  step: number
  title: string
  description?: string
  /** Right-aligned slot, e.g. a "ดูทั้งหมด" link or a help button. */
  action?: ReactNode
  id?: string
}

/** Numbered section header for the top-up flow and other stepped content. */
export default function StepHeader({ step, title, description, action, id }: StepHeaderProps) {
  return (
    <div
      id={id}
      className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-3"
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-control border border-accent/60 font-display text-[13px] font-semibold text-accent tabular-nums"
        >
          {step}
        </span>
        <div>
          <h2 className="font-display text-base leading-snug font-medium text-ink">
            <span className="sr-only">ขั้นตอนที่ {step}: </span>
            {title}
          </h2>
          {description && <p className="mt-1 text-[13px] leading-relaxed text-mute">{description}</p>}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
