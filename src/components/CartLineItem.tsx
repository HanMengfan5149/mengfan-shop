import { formatTHB } from '../lib/format'
import type { ResolvedCartLine } from '../lib/cart'

type CartLineItemProps = {
  line: ResolvedCartLine
  onQuantityChange: (quantity: number) => void
  onRemove: () => void
}

/** One cart row: fixed account quantity or voucher stepper, total and remove. */
export default function CartLineItem({ line, onQuantityChange, onRemove }: CartLineItemProps) {
  const editable = line.maxQuantity > 1

  return (
    <li className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <p className="font-display text-sm leading-snug font-medium text-ink">{line.title}</p>
        <p className="mt-1 text-[13px] leading-relaxed text-mute">{line.detail}</p>
        <p className="mt-1 text-[13px] text-mute">
          {formatTHB(line.unitPrice)} / ชิ้น
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
        {editable ? (
          <div
            role="group"
            aria-label={`จำนวน ${line.title}`}
            className="flex items-center rounded-control border border-line bg-surface"
          >
            <button
              type="button"
              onClick={() => onQuantityChange(line.item.quantity - 1)}
              disabled={line.item.quantity <= 1}
              aria-label={`ลดจำนวน ${line.title}`}
              className="grid size-11 place-items-center rounded-control text-mute transition-colors duration-150 hover:bg-surface-2 hover:text-ink disabled:cursor-not-allowed disabled:text-mute/40 disabled:hover:bg-transparent"
            >
              −
            </button>
            <span className="min-w-8 text-center font-display text-sm font-medium text-ink tabular-nums">
              {line.item.quantity}
            </span>
            <button
              type="button"
              onClick={() => onQuantityChange(line.item.quantity + 1)}
              disabled={line.item.quantity >= line.maxQuantity}
              aria-label={`เพิ่มจำนวน ${line.title}`}
              className="grid size-11 place-items-center rounded-control text-mute transition-colors duration-150 hover:bg-surface-2 hover:text-ink disabled:cursor-not-allowed disabled:text-mute/40 disabled:hover:bg-transparent"
            >
              +
            </button>
          </div>
        ) : (
          <span className="text-[13px] text-mute">จำนวน 1</span>
        )}

        <p className="font-display text-base font-semibold text-accent tabular-nums">
          {formatTHB(line.lineTotal)}
        </p>

        <button
          type="button"
          onClick={onRemove}
          aria-label={`ลบ ${line.title} ออกจากตะกร้า`}
          className="inline-flex min-h-11 items-center rounded-control px-2 text-[13px] font-medium text-mute transition-colors duration-150 hover:bg-surface-2 hover:text-danger"
        >
          ลบ
        </button>
      </div>
    </li>
  )
}
