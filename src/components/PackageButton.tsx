import { formatNumber, formatTHB } from '../lib/format'
import Badge from './Badge'

type PackageButtonProps = {
  amount: number
  price: number
  currency: string
  bonus?: number
  selected?: boolean
  disabled?: boolean
  onSelect?: () => void
}

/**
 * Package option. Price is always on the button (DESIGN.md Part A).
 * Selected = 2px accent border + one-tone-lighter surface.
 */
export default function PackageButton({
  amount,
  price,
  currency,
  bonus,
  selected = false,
  disabled = false,
  onSelect,
}: PackageButtonProps) {
  const state = disabled
    ? 'cursor-not-allowed border-line bg-surface text-mute'
    : selected
      ? 'border-accent bg-surface-2 text-ink'
      : 'border-line bg-surface text-ink hover:border-mute/50 hover:bg-surface-2'

  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      onClick={onSelect}
      className={`flex min-h-11 w-full flex-col gap-1 rounded-control border-2 p-3 text-start transition-colors duration-150 active:scale-[0.97] disabled:active:scale-100 ${state}`}
    >
      <span className="flex items-baseline gap-1.5">
        <span className="font-display text-sm font-medium tabular-nums">{formatNumber(amount)}</span>
        <span className="text-[13px] text-mute">{currency}</span>
      </span>

      {bonus ? (
        <Badge tone={disabled ? 'neutral' : 'success'} className="self-start">
          โบนัส +{formatNumber(bonus)}
        </Badge>
      ) : null}

      <span
        className={`mt-auto pt-1 font-display text-base font-semibold tabular-nums ${
          disabled ? 'text-mute' : 'text-accent'
        }`}
      >
        {formatTHB(price)}
      </span>
    </button>
  )
}
