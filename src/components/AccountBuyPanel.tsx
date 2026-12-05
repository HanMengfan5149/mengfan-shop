import { Link } from 'react-router-dom'
import { ACCOUNT_TRUST } from '../data/accountDetail'
import { formatDelivery, formatNumber, formatTHB } from '../lib/format'
import type { Account } from '../types'
import Badge from './Badge'

type AccountBuyPanelProps = {
  account: Account
  inCart: boolean
  onAdd: () => void
}

/** Price, warranty, delivery, mock trust signals and both buy surfaces. */
export default function AccountBuyPanel({ account, inCart, onAdd }: AccountBuyPanelProps) {
  const soldOut = account.stock <= 0

  return (
    <aside aria-label="สรุปการซื้อ" className="rounded-card border border-line bg-surface">
      <div className="p-4">
        <p className="text-[13px] text-mute">ราคา</p>
        <p
          className={`font-display text-3xl leading-tight font-semibold tabular-nums ${
            soldOut ? 'text-mute' : 'text-accent'
          }`}
        >
          {formatTHB(account.price)}
        </p>
        <p
          className={`mt-1 text-[13px] ${
            soldOut ? 'font-medium text-danger' : account.stock <= 2 ? 'text-highlight' : 'text-mute'
          }`}
        >
          {soldOut ? 'สินค้าหมด' : `เหลือ ${account.stock} ชิ้น`}
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-line py-3">
          <div>
            <dt className="text-[13px] text-mute">ประกัน</dt>
            <dd className="text-sm text-ink">{account.warrantyDays} วัน</dd>
          </div>
          <div>
            <dt className="text-[13px] text-mute">ส่งมอบ</dt>
            <dd className="text-sm text-ink">{formatDelivery(account.deliveryMinutes)}</dd>
          </div>
        </dl>

        <BuyAction
          account={account}
          inCart={inCart}
          onAdd={onAdd}
          className="mt-4 hidden w-full md:inline-flex"
        />

        <p className="mt-3 text-[13px] leading-relaxed text-mute">
          การซื้อไอดีเป็นการจำลองในเวอร์ชันนี้ ยังไม่มีการตัดเงินจริง
        </p>
      </div>

      <div className="border-t border-line p-4">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-display text-sm leading-snug font-medium text-ink">
            ความน่าเชื่อถือของร้าน
          </h2>
          <Badge>ข้อมูลตัวอย่าง</Badge>
        </div>

        <dl className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <dt className="text-[13px] text-mute">ส่งมอบแล้ว</dt>
            <dd className="font-display text-base font-semibold text-ink tabular-nums">
              {formatNumber(ACCOUNT_TRUST.completedOrders)} ออเดอร์
            </dd>
          </div>
          <div>
            <dt className="text-[13px] text-mute">คะแนนร้าน</dt>
            <dd className="font-display text-base font-semibold text-ink tabular-nums">
              {ACCOUNT_TRUST.rating.toFixed(1)} / 5
            </dd>
            <dd className="text-[13px] text-mute">
              {formatNumber(ACCOUNT_TRUST.reviewCount)} รีวิว
            </dd>
          </div>
        </dl>

        <p className="mt-3 text-[13px] leading-relaxed text-mute">
          ตัวเลขเหล่านี้เป็นข้อมูลตัวอย่างสำหรับการพัฒนา
        </p>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
        <div className="mx-auto flex max-w-6xl items-center gap-3">
          <div className="min-w-0">
            <p className="text-[13px] text-mute">ราคา</p>
            <p
              className={`font-display text-lg leading-tight font-semibold tabular-nums ${
                soldOut ? 'text-mute' : 'text-accent'
              }`}
            >
              {formatTHB(account.price)}
            </p>
          </div>

          <BuyAction
            account={account}
            inCart={inCart}
            onAdd={onAdd}
            className="ms-auto inline-flex shrink-0"
          />
        </div>
      </div>
    </aside>
  )
}

type BuyActionProps = {
  account: Account
  inCart: boolean
  onAdd: () => void
  className: string
}

/**
 * Shared action for the panel and the mobile bar. The panel hides it on mobile
 * (`hidden md:inline-flex`) so only one control is reachable at a time.
 */
function BuyAction({ account, inCart, onAdd, className }: BuyActionProps) {
  const base =
    'min-h-11 items-center justify-center rounded-control px-4 text-[13px] font-semibold transition-colors duration-150'

  if (account.stock <= 0) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        className={`${base} cursor-not-allowed border border-line bg-surface-2 text-mute ${className}`}
      >
        สินค้าหมด
      </button>
    )
  }

  if (inCart) {
    return (
      <Link
        to="/cart"
        aria-label="อยู่ในตะกร้าแล้ว ไปที่หน้าตะกร้า"
        className={`${base} border border-success/50 bg-surface-2 text-success hover:border-success/70 ${className}`}
      >
        อยู่ในตะกร้าแล้ว
      </Link>
    )
  }

  return (
    <button
      type="button"
      onClick={onAdd}
      className={`${base} bg-accent text-on-accent hover:bg-accent-hover active:scale-[0.97] ${className}`}
    >
      เพิ่มลงตะกร้า
    </button>
  )
}
