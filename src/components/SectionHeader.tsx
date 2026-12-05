import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type SectionHeaderProps = {
  title: string
  description?: string
  /** Small status label shown next to the title, e.g. "ข้อมูลตัวอย่าง". */
  badge?: ReactNode
  link?: {
    to: string
    label?: string
    ariaLabel?: string
  }
  id?: string
}

/** Title row for home sections: heading, optional note, right-aligned link. */
export default function SectionHeader({
  title,
  description,
  badge,
  link,
  id,
}: SectionHeaderProps) {
  return (
    <div
      id={id}
      className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b border-line pb-3"
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-display text-xl leading-snug font-medium text-ink sm:text-2xl">
            {title}
          </h2>
          {badge}
        </div>
        {description && (
          <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-mute">{description}</p>
        )}
      </div>

      {link && (
        <Link
          to={link.to}
          aria-label={link.ariaLabel}
          className="inline-flex min-h-11 shrink-0 items-center text-[13px] font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
        >
          {link.label ?? 'ดูทั้งหมด'}
        </Link>
      )}
    </div>
  )
}
