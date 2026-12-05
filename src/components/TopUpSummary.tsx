import { motion, useReducedMotion } from 'motion/react'
import { formatTHB } from '../lib/format'
import StepHeader from './StepHeader'

export type SummaryRow = { label: string; value: string }

type TopUpSummaryProps = {
  rows: SummaryRow[]
  total: number | null
  /** Always clickable; the flow validates and focuses the first problem. */
  onCheckout: () => void
  /** Hidden in the /dev gallery so several previews do not stack fixed bars. */
  showMobileBar?: boolean
}

/** Step 6: always-visible total + primary action, plus a mobile sticky bar. */
export default function TopUpSummary({
  rows,
  total,
  onCheckout,
  showMobileBar = true,
}: TopUpSummaryProps) {
  const reduceMotion = useReducedMotion()

  const price = (
    <motion.span
      key={total ?? 'empty'}
      initial={reduceMotion || total === null ? false : { scale: 1.06 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.25 }}
      className={`inline-block font-display font-semibold tabular-nums ${
        total === null ? 'text-mute' : 'text-accent'
      }`}
    >
      {total === null ? '—' : formatTHB(total)}
    </motion.span>
  )

  return (
    <section>
      <StepHeader
        step={6}
        title="ตรวจสอบและชำระเงิน"
        description="ตรวจสอบรายละเอียดก่อนกดยืนยัน"
      />

      <div className="mt-3 rounded-card border border-line bg-surface p-4">
        <dl className="space-y-2">
          {rows.map((row) => (
            <div key={row.label} className="flex items-baseline justify-between gap-4">
              <dt className="shrink-0 text-[13px] text-mute">{row.label}</dt>
              <dd className="min-w-0 text-end text-[13px] break-words text-ink">{row.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-line pt-3">
          <span className="text-[13px] text-mute">รวม</span>
          <span className="text-lg">{price}</span>
        </div>

        <button
          type="button"
          onClick={onCheckout}
          className="mt-4 hidden min-h-11 w-full items-center justify-center rounded-control bg-accent px-4 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover active:scale-[0.97] md:inline-flex"
        >
          ตรวจสอบและชำระเงิน
        </button>
      </div>

      {showMobileBar && (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
          <div className="mx-auto flex max-w-6xl items-center gap-3">
            <div className="min-w-0">
              <p className="text-[13px] text-mute">รวม</p>
              <p className="text-lg leading-tight">{price}</p>
            </div>
            <button
              type="button"
              onClick={onCheckout}
              className="ms-auto inline-flex min-h-11 flex-1 items-center justify-center rounded-control bg-accent px-4 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover active:scale-[0.97]"
            >
              ตรวจสอบและชำระเงิน
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
