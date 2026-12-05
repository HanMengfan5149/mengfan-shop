import { Link } from 'react-router-dom'
import { MOBILE_BAR_CLEARANCE } from '../lib/layout'

type FooterProps = {
  /** Reserve space below the footer for TopUpFlow's fixed mobile bar. */
  mobileBarClearance?: boolean
}

const columns = [
  {
    title: 'ร้านค้า',
    links: [
      { to: '/topup', label: 'เติมเกม' },
      { to: '/ids', label: 'ซื้อไอดีเกม' },
      { to: '/vouchers', label: 'บัตรของขวัญ' },
    ],
  },
  {
    title: 'บัญชีของฉัน',
    links: [
      { to: '/cart', label: 'ตะกร้าสินค้า' },
      { to: '/orders', label: 'ประวัติคำสั่งซื้อ' },
    ],
  },
]

export default function Footer({ mobileBarClearance = false }: FooterProps) {
  return (
    <footer
      className={`border-t border-line/70 bg-surface/40 ${
        mobileBarClearance ? MOBILE_BAR_CLEARANCE : ''
      }`}
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link
              to="/"
              aria-label="Mengfan หน้าแรก"
              className="inline-flex h-11 items-center text-ink"
            >
              <span className="font-display text-lg font-semibold tracking-[0.2em]">
                MENGFAN
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-mute">
              เติมเกม ซื้อไอดี และบัตรของขวัญในที่เดียว ราคาชัดเจน
              เติมไว ไม่ต้องใช้รหัสผ่านเกม
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-control border border-success/30 bg-bg/60 px-3 py-2 text-xs text-mute">
              <span aria-hidden="true" className="size-2 rounded-full bg-success" />
              เราไม่ขอรหัสผ่านเกมของคุณ ไม่ว่ากรณีใด ๆ
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="font-display text-sm font-semibold tracking-tight text-ink">
                {column.title}
              </h2>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-mute transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line/70 pt-6 text-xs text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Mengfan. สงวนลิขสิทธิ์</p>
          <p>ราคาทั้งหมดเป็นเงินบาทไทย (฿) · ข้อมูลตัวอย่างสำหรับการพัฒนา</p>
        </div>
      </div>
    </footer>
  )
}
