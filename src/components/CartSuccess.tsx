import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { formatDateTime, formatTHB } from '../lib/format'
import { ORDER_TYPE_LABELS } from '../lib/orders'
import { paymentMethodLabel } from '../lib/payments'
import type { Order } from '../types'
import Badge from './Badge'

type CartSuccessProps = {
  orders: readonly Order[]
}

/** Mock success panel after cart checkout. No real payment has happened. */
export default function CartSuccess({ orders }: CartSuccessProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <section className="rounded-card border border-line bg-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 ref={headingRef} tabIndex={-1} className="font-display text-lg font-medium text-ink">
            ได้รับคำสั่งซื้อแล้ว
          </h2>
          <p className="mt-1 text-[13px] leading-relaxed text-mute">
            บันทึกคำสั่งซื้อจำลองไว้ในเครื่องนี้แล้ว ไม่มีการตัดเงินจริง
          </p>
        </div>
        <Badge>ข้อมูลจำลอง</Badge>
      </div>

      <ul className="mt-4 space-y-2">
        {orders.map((order) => (
          <li key={order.id} className="rounded-control border border-line bg-surface-2 p-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[13px] text-mute">{ORDER_TYPE_LABELS[order.type]}</p>
                <p className="font-display text-base font-semibold tracking-wide text-ink tabular-nums">
                  {order.id}
                </p>
                <p className="mt-0.5 text-[13px] text-mute">{formatDateTime(order.createdAt)}</p>
              </div>
              <p className="font-display text-lg font-semibold text-accent tabular-nums">
                {formatTHB(order.total)}
              </p>
            </div>
            <p className="mt-2 text-[13px] text-mute">
              ชำระผ่าน <span className="text-ink">{paymentMethodLabel(order.paymentMethod)}</span>
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Link
          to="/orders"
          className="inline-flex min-h-11 items-center justify-center rounded-control bg-accent px-4 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover active:scale-[0.97]"
        >
          ดูประวัติคำสั่งซื้อ
        </Link>
        <Link
          to="/ids"
          className="inline-flex min-h-11 items-center justify-center rounded-control border border-line bg-surface-2 px-4 text-sm font-medium text-ink transition-colors duration-150 hover:border-mute/50"
        >
          กลับไปเลือกสินค้า
        </Link>
      </div>
    </section>
  )
}
