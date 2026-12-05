import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import AccountBuyPanel from '../components/AccountBuyPanel'
import {
  CoverageBox,
  DeliverySteps,
  VerifiedChecklist,
} from '../components/AccountDetailSections'
import ArtSlot from '../components/ArtSlot'
import Badge from '../components/Badge'
import FaqSection from '../components/FaqSection'
import PageShell from '../components/PageShell'
import Toast from '../components/Toast'
import { useCart } from '../context/useCart'
import { ACCOUNT_FAQ } from '../data/accountDetail'
import { getAccount } from '../data/accounts'
import { getGame } from '../data/games'
import { formatDate } from '../lib/format'
import { MOBILE_BAR_CLEARANCE } from '../lib/layout'

type ToastState = { message: string; tone: 'success' | 'danger' } | null

export default function AccountDetail() {
  const { id } = useParams()
  const account = id ? getAccount(id) : undefined
  const { items, addAccount } = useCart()
  const [toast, setToast] = useState<ToastState>(null)

  if (!account) {
    return (
      <PageShell
        eyebrow="ตลาดไอดี"
        title="ไม่พบไอดีนี้"
        description="ลิงก์อาจเก่า หรือไอดีนี้ถูกนำออกจากตลาดแล้ว"
      >
        <div className="rounded-card border border-line bg-surface p-5">
          <p className="text-sm text-ink">ลองกลับไปดูไอดีอื่นที่ยังพร้อมส่ง</p>
          <Link
            to="/ids"
            className="mt-4 inline-flex min-h-11 items-center justify-center rounded-control bg-accent px-4 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover active:scale-[0.97]"
          >
            กลับไปหน้าไอดีทั้งหมด
          </Link>
        </div>
      </PageShell>
    )
  }

  const game = getGame(account.gameId)
  const accountId = account.id
  const inCart = items.some((item) => item.kind === 'account' && item.accountId === accountId)

  function handleAdd() {
    const result = addAccount(accountId)
    setToast({ message: result.message, tone: result.ok ? 'success' : 'danger' })
  }

  return (
    <div className={MOBILE_BAR_CLEARANCE}>
      <section className="border-b border-line bg-surface/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <nav aria-label="เส้นทาง" className="flex flex-wrap items-center gap-2 text-[13px] text-mute">
            <Link to="/" className="transition-colors duration-150 hover:text-ink">
              หน้าแรก
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/ids" className="transition-colors duration-150 hover:text-ink">
              ไอดีเกม
            </Link>
            <span aria-hidden="true">/</span>
            <span className="min-w-0 truncate">{game?.name ?? 'ไม่ระบุเกม'}</span>
          </nav>

          <h1 className="mt-3 max-w-3xl font-display text-2xl leading-tight font-medium tracking-tight text-ink sm:text-3xl">
            {account.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px] text-mute">
            <span>{game?.name ?? 'ไม่ระบุเกม'}</span>
            {account.rank && <Badge>{account.rank}</Badge>}
            <span>ลงประกาศ {formatDate(account.listedAt)}</span>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="grid grid-cols-2 gap-3">
              <ArtSlot ratio="4/3" label="ภาพหน้าจอหลัก 4:3" className="col-span-2" />
              <ArtSlot ratio="4/3" label="ภาพหน้าจอ 2 4:3" />
              <ArtSlot ratio="4/3" label="ภาพหน้าจอ 3 4:3" />
            </div>

            <section className="rounded-card border border-line bg-surface p-4">
              <h2 className="font-display text-base leading-snug font-medium text-ink">
                จุดเด่นของไอดี
              </h2>
              <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-mute">
                {account.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-badge bg-accent" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>

            <VerifiedChecklist items={account.verifiedChecklist} />
            <DeliverySteps />
            <CoverageBox warrantyDays={account.warrantyDays} />
          </div>

          <div className="lg:col-span-5">
            <AccountBuyPanel account={account} inCart={inCart} onAdd={handleAdd} />
          </div>
        </div>
      </div>

      <FaqSection
        items={ACCOUNT_FAQ}
        title="คำถามก่อนซื้อไอดี"
        description="เรื่องการส่งมอบ การเปลี่ยนอีเมล และขอบเขตประกัน"
        badge={<Badge>ข้อมูลตัวอย่าง</Badge>}
        id="account-faq"
      />

      <Toast
        open={toast !== null}
        message={toast?.message ?? ''}
        tone={toast?.tone}
        action={
          toast?.tone === 'success' ? (
            <Link
              to="/cart"
              className="self-center text-[13px] font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
            >
              ไปที่ตะกร้า
            </Link>
          ) : undefined
        }
        onClose={() => setToast(null)}
      />
    </div>
  )
}
