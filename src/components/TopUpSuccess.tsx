import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { formatTHB } from '../lib/format'
import { paymentMethodLabel } from '../lib/payments'
import type { Order } from '../types'
import Badge from './Badge'

type TopUpSuccessProps = {
  order: Order
  onCopy: () => void
  onRestart: () => void
}

/** Mock success screen: order number + delivery estimate. No real payment. */
export default function TopUpSuccess({ order, onCopy, onRestart }: TopUpSuccessProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const item = order.items[0]

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <section className="rounded-card border border-line bg-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-lg font-medium text-ink"
          >
            ได้รับคำสั่งซื้อแล้ว
          </h2>
          <p className="mt-1 text-[13px] text-mute">นี่คือคำสั่งซื้อจำลอง ไม่มีการตัดเงินจริง</p>
        </div>
        <Badge>ข้อมูลจำลอง</Badge>
      </div>

      <div className="mt-4 rounded-control border border-line bg-surface-2 p-3">
        <p className="text-[13px] text-mute">เลขคำสั่งซื้อ</p>
        <p className="mt-0.5 font-display text-xl font-semibold tracking-wide text-ink tabular-nums">
          {order.id}
        </p>
      </div>

      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[13px]">
        <dt className="text-mute">รายการ</dt>
        <dd className="text-ink">{item?.label ?? '—'}</dd>
        {item?.detail && (
          <>
            <dt className="text-mute">รายละเอียด</dt>
            <dd className="font-display break-all text-ink tabular-nums">{item.detail}</dd>
          </>
        )}
        <dt className="text-mute">ชำระผ่าน</dt>
        <dd className="text-ink">{paymentMethodLabel(order.paymentMethod)}</dd>
        <dt className="text-mute">ยอดชำระ</dt>
        <dd className="font-display font-semibold text-accent tabular-nums">
          {formatTHB(order.total)}
        </dd>
      </dl>

      {order.contact && (
        <p className="mt-4 rounded-control border border-line bg-surface-2 p-3 text-[13px] leading-relaxed text-mute">
          จัดส่งประมาณ 5–15 นาที หลังชำระเงิน และส่งใบเสร็จไปที่{' '}
          <span className="break-all text-ink">{order.contact}</span>
        </p>
      )}

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex min-h-11 items-center justify-center rounded-control border border-line bg-surface-2 px-4 text-sm font-medium text-ink transition-colors duration-150 hover:border-mute/50 active:scale-[0.97]"
        >
          คัดลอกเลขคำสั่งซื้อ
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex min-h-11 items-center justify-center rounded-control bg-accent px-4 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover active:scale-[0.97]"
        >
          เริ่มรายการใหม่
        </button>
        <Link
          to="/orders"
          className="inline-flex min-h-11 items-center justify-center rounded-control border border-line bg-surface-2 px-4 text-sm font-medium text-ink transition-colors duration-150 hover:border-mute/50"
        >
          ดูประวัติคำสั่งซื้อ
        </Link>
      </div>
    </section>
  )
}
