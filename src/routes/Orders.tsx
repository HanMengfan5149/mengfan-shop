import { Link } from 'react-router-dom'
import Badge from '../components/Badge'
import PageShell from '../components/PageShell'
import { formatDateTime, formatTHB } from '../lib/format'
import { loadOrders, ORDER_TYPE_LABELS } from '../lib/orders'
import { paymentMethodLabel } from '../lib/payments'

/** Minimal read-only history. Task 10 can expand filters and detail views. */
export default function Orders() {
  const orders = loadOrders()

  return (
    <PageShell
      eyebrow="คำสั่งซื้อ"
      title="ประวัติคำสั่งซื้อ"
      description="รายการที่บันทึกไว้ในเครื่องนี้ · ข้อมูลจำลอง ไม่มีการตัดเงินจริง"
    >
      {orders.length === 0 ? (
        <div className="rounded-card border border-line bg-surface p-5">
          <h2 className="font-display text-base font-medium text-ink">ยังไม่มีคำสั่งซื้อ</h2>
          <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-mute">
            เมื่อเติมเกม ซื้อไอดี หรือซื้อบัตรของขวัญ คำสั่งซื้อจำลองจะถูกบันทึกไว้ที่นี่
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Link
              to="/topup"
              className="inline-flex min-h-11 items-center justify-center rounded-control bg-accent px-4 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover active:scale-[0.97]"
            >
              เติมเกม
            </Link>
            <Link
              to="/ids"
              className="inline-flex min-h-11 items-center justify-center rounded-control border border-line bg-surface-2 px-4 text-sm font-medium text-ink transition-colors duration-150 hover:border-mute/50"
            >
              ดูไอดีเกม
            </Link>
            <Link
              to="/vouchers"
              className="inline-flex min-h-11 items-center justify-center rounded-control px-4 text-sm font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
            >
              ดูบัตรของขวัญ
            </Link>
          </div>
        </div>
      ) : (
        <ul className="space-y-3">
          {orders.map((order) => (
            <li key={order.id} className="rounded-card border border-line bg-surface p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{ORDER_TYPE_LABELS[order.type]}</Badge>
                    <span className="font-display text-sm font-semibold tracking-wide text-ink tabular-nums">
                      {order.id}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] text-mute">{formatDateTime(order.createdAt)}</p>
                </div>
                <p className="font-display text-lg font-semibold text-accent tabular-nums">
                  {formatTHB(order.total)}
                </p>
              </div>

              <ul className="mt-3 divide-y divide-line border-y border-line">
                {order.items.map((item, index) => (
                  <li
                    key={`${order.id}-${index}`}
                    className="flex items-start justify-between gap-3 py-2 text-[13px]"
                  >
                    <span className="min-w-0 text-ink">
                      {item.label}
                      <span className="mt-0.5 block text-mute">
                        {item.detail ? `${item.detail} · ` : ''}จำนวน {item.quantity}
                      </span>
                    </span>
                    <span className="shrink-0 font-display font-medium text-ink tabular-nums">
                      {formatTHB(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-3 text-[13px] text-mute">
                ชำระผ่าน <span className="text-ink">{paymentMethodLabel(order.paymentMethod)}</span>
                {order.contact ? (
                  <>
                    {' · '}ติดต่อ <span className="break-all text-ink">{order.contact}</span>
                  </>
                ) : null}
              </p>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  )
}
