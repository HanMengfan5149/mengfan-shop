import { Link } from 'react-router-dom'
import { getGame } from '../data/games'
import { formatDelivery, formatTHB } from '../lib/format'
import type { Account } from '../types'
import ArtSlot from './ArtSlot'
import Badge from './Badge'

type AccountCardProps = {
  account: Account
  className?: string
}

/**
 * Marketplace listing card. Sold-out cards keep their art and readable text:
 * we mute the title/price instead of fading the whole card, and the buy
 * control stays visible but disabled.
 */
export default function AccountCard({ account, className = '' }: AccountCardProps) {
  const game = getGame(account.gameId)
  const soldOut = account.stock <= 0

  return (
    <article
      className={`flex h-full flex-col rounded-card border border-line bg-surface transition-colors duration-150 hover:border-mute/50 hover:bg-surface-2 focus-within:border-mute/60 ${className}`}
    >
      <Link
        to={`/ids/${account.id}`}
        aria-label={`ดูรายละเอียด ${account.title}`}
        className="flex flex-1 flex-col gap-3 p-2 pb-0"
      >
        <ArtSlot ratio="4/3" label="ภาพบัญชี 4:3" />

        <div className="flex flex-col gap-2 px-2">
          <div className="flex items-center justify-between gap-2">
            <span
              className="min-w-0 flex-1 truncate text-[13px] text-mute"
              title={game?.name ?? 'ไม่ระบุเกม'}
            >
              {game?.name ?? 'ไม่ระบุเกม'}
            </span>
            {account.rank && (
              <Badge tone="neutral" className="shrink-0">
                {account.rank}
              </Badge>
            )}
          </div>

          <h3
            className={`font-display text-sm leading-snug font-medium ${
              soldOut ? 'text-mute' : 'text-ink'
            }`}
          >
            {account.title}
          </h3>

          <ul className="space-y-1 text-[13px] leading-relaxed text-mute">
            {account.highlights.slice(0, 3).map((highlight) => (
              <li key={highlight} className="flex gap-2">
                <CheckIcon />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </Link>

      <div className="flex flex-col gap-3 p-4 pt-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>ประกัน {account.warrantyDays} วัน</Badge>
          <span className="text-[13px] text-mute">{formatDelivery(account.deliveryMinutes)}</span>
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-3">
          <div>
            <p
              className={`text-[13px] ${
                soldOut
                  ? 'font-medium text-danger'
                  : account.stock <= 2
                    ? 'text-highlight'
                    : 'text-mute'
              }`}
            >
              {soldOut ? 'สินค้าหมด' : `เหลือ ${account.stock} ชิ้น`}
            </p>
            <p
              className={`font-display text-lg font-semibold tabular-nums ${
                soldOut ? 'text-mute' : 'text-accent'
              }`}
            >
              {formatTHB(account.price)}
            </p>
          </div>

          {soldOut ? (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex min-h-11 cursor-not-allowed items-center rounded-control border border-line bg-surface-2 px-4 text-[13px] font-semibold text-mute"
            >
              ซื้อไอดี
            </button>
          ) : (
            <Link
              to={`/ids/${account.id}`}
              className="inline-flex min-h-11 items-center rounded-control bg-accent px-4 text-[13px] font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover active:scale-[0.97]"
            >
              ซื้อไอดี
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-1 size-3.5 shrink-0 text-mute"
    >
      <path d="m3 8.5 3.2 3.2L13 4.5" />
    </svg>
  )
}
