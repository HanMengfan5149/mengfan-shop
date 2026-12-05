import { motion, useReducedMotion } from 'motion/react'
import { useRef, useState } from 'react'
import { useCart } from '../context/useCart'
import { buildCartOrders, type ResolvedCartLine } from '../lib/cart'
import { formatTHB } from '../lib/format'
import { saveOrder } from '../lib/orders'
import { paymentMethodLabel } from '../lib/payments'
import type { Order, PaymentMethod } from '../types'
import ConfirmDialog from './ConfirmDialog'
import PaymentMethodPicker from './PaymentMethodPicker'

type CartCheckoutProps = {
  lines: readonly ResolvedCartLine[]
  count: number
  subtotal: number
  onComplete: (orders: Order[]) => void
}

/** Payment method, total, final confirm and mock order saving for /cart. */
export default function CartCheckout({ lines, count, subtotal, onComplete }: CartCheckoutProps) {
  const { clear } = useCart()
  const reduceMotion = useReducedMotion()
  const [method, setMethod] = useState<PaymentMethod | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const pickerRef = useRef<HTMLDivElement>(null)

  function openConfirm() {
    if (!method) {
      setError('เลือกช่องทางชำระเงินก่อน')
      const firstInput = pickerRef.current?.querySelector<HTMLInputElement>('input')
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      firstInput?.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' })
      firstInput?.focus({ preventScroll: true })
      return
    }

    setError(null)
    setOpen(true)
  }

  function confirmOrders() {
    if (!method) return

    const orders = buildCartOrders(
      lines.map((line) => line.item),
      method,
    )
    for (const order of orders) saveOrder(order)

    setOpen(false)
    clear()
    onComplete(orders)
  }

  return (
    <aside className="rounded-card border border-line bg-surface p-4 lg:sticky lg:top-20">
      <h2 className="font-display text-base font-medium text-ink">สรุปคำสั่งซื้อ</h2>

      <dl className="mt-3 space-y-2 border-b border-line pb-3">
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-[13px] text-mute">จำนวนสินค้า</dt>
          <dd className="text-[13px] text-ink tabular-nums">{count} ชิ้น</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-[13px] text-mute">รวม</dt>
          <dd className="text-lg">
            <motion.span
              key={subtotal}
              initial={reduceMotion ? false : { scale: 1.06 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.25 }}
              className="inline-block font-display font-semibold text-accent tabular-nums"
            >
              {formatTHB(subtotal)}
            </motion.span>
          </dd>
        </div>
      </dl>

      <div ref={pickerRef} className="mt-4">
        <PaymentMethodPicker
          value={method}
          onChange={(next) => {
            setMethod(next)
            setError(null)
          }}
          error={error}
        />
      </div>

      <button
        type="button"
        onClick={openConfirm}
        className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-control bg-accent px-4 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover active:scale-[0.97]"
      >
        ตรวจสอบและชำระเงิน
      </button>

      <ConfirmDialog
        open={open}
        title="ยืนยันคำสั่งซื้อ"
        description="ตรวจสอบรายการและช่องทางชำระเงินก่อนยืนยัน"
        confirmLabel="ยืนยันคำสั่งซื้อ"
        onClose={() => setOpen(false)}
        onConfirm={confirmOrders}
      >
        <ul className="divide-y divide-line rounded-control border border-line">
          {lines.map((line) => (
            <li
              key={line.key}
              className="flex items-start justify-between gap-3 px-3 py-2 text-[13px]"
            >
              <span className="min-w-0 text-ink">
                {line.title}
                <span className="mt-0.5 block text-mute">จำนวน {line.item.quantity}</span>
              </span>
              <span className="shrink-0 font-display font-medium text-ink tabular-nums">
                {formatTHB(line.lineTotal)}
              </span>
            </li>
          ))}
        </ul>

        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[13px]">
          <dt className="text-mute">ชำระผ่าน</dt>
          <dd className="text-ink">{paymentMethodLabel(method)}</dd>
          <dt className="text-mute">รวม</dt>
          <dd className="font-display font-semibold text-accent tabular-nums">
            {formatTHB(subtotal)}
          </dd>
        </dl>

        <p className="mt-3 rounded-control border border-line bg-surface-2 p-3 text-[13px] leading-relaxed text-mute">
          ข้อมูลจำลอง ไม่มีการตัดเงินจริง
        </p>
      </ConfirmDialog>
    </aside>
  )
}
