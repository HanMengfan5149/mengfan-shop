import { Link } from 'react-router-dom'
import { formatTHB } from '../lib/format'
import type { Game } from '../types'
import ArtSlot from './ArtSlot'
import Badge from './Badge'

type GameCardProps = {
  game: Game
  badge?: 'HOT' | 'NEW'
  className?: string
}

/**
 * Game tile. Hover only shifts the border and surface one tone —
 * no lift, no shadow, no glow.
 */
export default function GameCard({ game, badge, className = '' }: GameCardProps) {
  const fromPrice = Math.min(...game.packs.map((pack) => pack.price))

  return (
    <Link
      to={`/topup/${game.id}`}
      className={`flex h-full flex-col rounded-card border border-line bg-surface p-2 transition-colors duration-150 hover:border-mute/50 hover:bg-surface-2 ${className}`}
    >
      <div className="relative">
        <ArtSlot ratio="3/4" label="ภาพปก 3:4" />
        {badge && (
          <span className="absolute end-2 top-2">
            <Badge tone={badge === 'HOT' ? 'accent' : 'highlight'}>{badge}</Badge>
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 px-2 pt-3 pb-2">
        <h3 className="font-display text-base leading-snug font-medium text-ink">{game.name}</h3>
        <p className="text-[13px] text-mute">{game.category}</p>
        <p className="mt-auto pt-3 text-[13px] text-mute">
          เริ่ม <span className="font-display text-base font-semibold text-accent tabular-nums">{formatTHB(fromPrice)}</span>
        </p>
      </div>
    </Link>
  )
}
