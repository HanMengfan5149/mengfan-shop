import type { ReactNode } from 'react'

type FilterChipProps = {
  active: boolean
  onClick: () => void
  children: ReactNode
}

/** Small toggle chip. 2px border keeps the height stable when selected. */
export default function FilterChip({ active, onClick, children }: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center rounded-control border-2 px-3 text-[13px] font-medium transition-colors duration-150 active:scale-[0.97] ${
        active
          ? 'border-accent bg-surface-2 text-ink'
          : 'border-line bg-surface text-mute hover:border-mute/50 hover:bg-surface-2 hover:text-ink'
      }`}
    >
      {children}
    </button>
  )
}
