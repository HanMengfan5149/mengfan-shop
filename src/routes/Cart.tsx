import { useState } from 'react'
import { Link } from 'react-router-dom'
import CartCheckout from '../components/CartCheckout'
import CartLineItem from '../components/CartLineItem'
import CartSuccess from '../components/CartSuccess'
import PageShell from '../components/PageShell'
import { useCart } from '../context/useCart'
import { resolveCart } from '../lib/cart'
import type { Order } from '../types'

/** `/cart` — account listings and vouchers only. Top-up stays buy-now. */
export default function Cart() {
  const { items, count, subtotal, setQuantity, removeItem } = useCart()
  const [completedOrders, setCompletedOrders] = useState<Order[] | null>(null)
  const lines = resolveCart(items)

  if (completedOrders) {
    return (
      <PageShell
        eyebrow="ตะกร้า"
        title="ชำระเงินสำเร็จ"
        description="รายการนี้เป็นการจำลอง ไม่มีการตัดเงินจริง"
      >
        <CartSuccess orders={completedOrders} />
      </PageShell>
    )
  }

  if (lines.length === 0) {
    return (
      <PageShell
        eyebrow="ตะกร้า"
        title="ตะกร้าสินค้า"
        description="ไอดีเกมและบัตรของขวัญที่เพิ่มไว้จะแสดงที่นี่"
      >
        <div className="rounded-card border border-line bg-surface p-5">
          <h2 className="font-display text-base font-medium text-ink">ตะกร้ายังว่าง</h2>
          <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-mute">
            เลือกไอดีเกมหรือบัตรของขวัญเพื่อเพิ่มลงตะกร้า ส่วนการเติมเกมซื้อเลยได้โดยไม่ต้องใช้ตะกร้า
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Link
              to="/ids"
              className="inline-flex min-h-11 items-center justify-center rounded-control bg-accent px-4 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover active:scale-[0.97]"
            >
              ดูไอดีเกม
            </Link>
            <Link
              to="/vouchers"
              className="inline-flex min-h-11 items-center justify-center rounded-control border border-line bg-surface-2 px-4 text-sm font-medium text-ink transition-colors duration-150 hover:border-mute/50"
            >
              ดูบัตรของขวัญ
            </Link>
            <Link
              to="/topup"
              className="inline-flex min-h-11 items-center justify-center rounded-control px-4 text-sm font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
            >
              เติมเกมเลย
            </Link>
          </div>
        </div>
      </PageShell>
    )
  }

  return (
    <PageShell
      eyebrow="ตะกร้า"
      title="ตะกร้าสินค้า"
      description="ตรวจสอบรายการและช่องทางชำระเงินก่อนยืนยันคำสั่งซื้อ"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <ul className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
            {lines.map((line) => (
              <CartLineItem
                key={line.key}
                line={line}
                onQuantityChange={(quantity) => setQuantity(line.item, quantity)}
                onRemove={() => removeItem(line.item)}
              />
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <CartCheckout
            lines={lines}
            count={count}
            subtotal={subtotal}
            onComplete={setCompletedOrders}
          />
        </div>
      </div>
    </PageShell>
  )
}
