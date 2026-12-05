import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import AccountCard from '../components/AccountCard'
import ArtSlot from '../components/ArtSlot'
import Badge, { type BadgeTone } from '../components/Badge'
import ConfirmDialog from '../components/ConfirmDialog'
import GameCard from '../components/GameCard'
import PackageButton from '../components/PackageButton'
import PageShell from '../components/PageShell'
import StepHeader from '../components/StepHeader'
import Toast from '../components/Toast'
import TopUpFlow from '../components/TopUpFlow'
import { useCart } from '../context/useCart'
import { ACCOUNTS } from '../data/accounts'
import { GAMES } from '../data/games'
import { formatTHB } from '../lib/format'

const RATIOS = ['16/6', '4/3', '3/4', '2/1', '5/1', '1/1']
const BADGE_TONES: BadgeTone[] = ['neutral', 'accent', 'highlight', 'success', 'danger']
const DEV_ACCOUNT_IDS = ['val-immortal-prime', 'ml-legend-v', 'ff-elite-hero', 'codm-legendary-drh']
const DEV_GAMES = [
  { game: GAMES[0], badge: undefined },
  { game: GAMES[1], badge: 'HOT' as const },
  { game: GAMES[9], badge: 'NEW' as const },
]

function devGame(id: string) {
  const game = GAMES.find((item) => item.id === id)
  if (!game) throw new Error(`Missing preview game: ${id}`)
  return game
}

const VALORANT = devGame('valorant')
const ROBLOX = devGame('roblox')

type DialogName = 'plain' | 'warning' | null
type ToastState = { message: string; tone: 'success' | 'danger' } | null

/** Temporary gallery for Task 3. Removed in Task 12. */
export default function Dev() {
  const rov = GAMES[0]
  const accounts = ACCOUNTS.filter((account) => DEV_ACCOUNT_IDS.includes(account.id))
  const [selectedPack, setSelectedPack] = useState<number | null>(2)
  const [dialog, setDialog] = useState<DialogName>(null)
  const [toast, setToast] = useState<ToastState>(null)
  const cart = useCart()

  function addDemoAccount() {
    const result = cart.addAccount('val-ascendant-starter')
    setToast({ message: result.message, tone: result.ok ? 'success' : 'danger' })
  }

  function addDemoVoucher() {
    const result = cart.addVoucher('steam-wallet', 500)
    setToast({ message: result.message, tone: result.ok ? 'success' : 'danger' })
  }

  function clearDemoCart() {
    cart.clear()
    setToast({ message: 'ล้างตะกร้าแล้ว', tone: 'success' })
  }

  function confirmMockOrder() {
    setDialog(null)
    setToast({ message: 'ยืนยันคำสั่งซื้อตัวอย่างแล้ว — นี่คือข้อมูล mock', tone: 'success' })
  }

  return (
    <PageShell
      eyebrow="Dev"
      title="แกลเลอรีคอมโพเนนต์"
      description="ทุกสถานะของคอมโพเนนต์ Task 3 — hover การ์ดเพื่อดูสถานะ hover, กดปุ่มเพื่อดู selected / disabled / dialog / toast"
    >
      <div className="space-y-10">
        <Section title="ArtSlot" description="ช่องภาพว่างจองพื้นที่ไว้ ไม่มี gradient หรือตัวอักษรยักษ์">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {RATIOS.map((ratio) => (
              <ArtSlot key={ratio} ratio={ratio} label={`ภาพตัวอย่าง ${ratio.replace('/', ':')}`} />
            ))}
          </div>
        </Section>

        <Section title="Badge" description="มุม 2px ข้อความ 13px ทุกโทน">
          <div className="flex flex-wrap items-center gap-2">
            {BADGE_TONES.map((tone) => (
              <Badge key={tone} tone={tone}>
                {tone}
              </Badge>
            ))}
            <Badge>ประกัน 14 วัน</Badge>
            <Badge tone="danger">สินค้าหมด</Badge>
          </div>
        </Section>

        <Section title="GameCard" description="ปกติ / HOT / NEW — วางเมาส์เพื่อดู hover (border + surface เปลี่ยนหนึ่งโทน)">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {DEV_GAMES.map(({ game, badge }) => (
              <GameCard key={game.id} game={game} badge={badge} />
            ))}
          </div>
        </Section>

        <Section
          title="PackageButton"
          description="ราคาอยู่บนปุ่มทุกใบ เลือกได้ทีละใบ ปุ่มสุดท้าย disabled"
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {rov.packs.map((pack, index) => (
              <PackageButton
                key={pack.amount}
                amount={pack.amount}
                price={pack.price}
                currency={rov.currency}
                bonus={pack.bonus}
                selected={selectedPack === index}
                disabled={index === rov.packs.length - 1}
                onSelect={() => setSelectedPack(index)}
              />
            ))}
          </div>
          <p className="mt-3 text-[13px] text-mute">เลือกอยู่: {selectedPack === null ? 'ยังไม่เลือก' : `แพ็กที่ ${selectedPack + 1}`}</p>
        </Section>

        <Section
          title="AccountCard"
          description="มีสินค้า / เหลือน้อย / สินค้าหมด — การ์ดที่หมดยังอ่านได้และยังเปิดดูรายละเอียดได้ ปุ่มซื้อถูกปิด"
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {accounts.map((account) => (
              <AccountCard key={account.id} account={account} />
            ))}
          </div>
        </Section>

        <Section title="StepHeader" description="หัวข้อแบบมีเลขขั้นตอน และช่อง action ด้านขวา">
          <div className="space-y-5">
            <StepHeader step={1} title="เลือกเกม" description="ค้นหาหรือเลือกจากหมวดหมู่" />
            <StepHeader
              step={2}
              title="กรอก UID"
              description="ตรวจสอบให้ตรงกับบัญชีในเกม"
              action={
                <Link
                  to="/topup"
                  className="inline-flex min-h-11 items-center text-[13px] font-medium text-accent hover:text-accent-hover"
                >
                  ดูทั้งหมด
                </Link>
              }
            />
            <StepHeader step={3} title="เลือกแพ็กเกจ" description="ราคาแสดงบนทุกปุ่ม" />
          </div>
        </Section>

        <Section title="ConfirmDialog" description="Esc หรือคลิกพื้นหลังเพื่อปิด โฟกัสเริ่มที่ปุ่มแก้ไข">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setDialog('plain')}
              className="inline-flex min-h-11 items-center rounded-control border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-mute/50"
            >
              เปิด dialog พื้นฐาน
            </button>
            <button
              type="button"
              onClick={() => setDialog('warning')}
              className="inline-flex min-h-11 items-center rounded-control border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-mute/50"
            >
              เปิด dialog พร้อมคำเตือน
            </button>
          </div>
        </Section>

        <Section title="Toast" description="ประกาศแบบ polite ปิดเองใน 4 วินาที หรือกดปิด">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setToast({ message: 'เพิ่มลงตะกร้าแล้ว', tone: 'success' })}
              className="inline-flex min-h-11 items-center rounded-control border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-mute/50"
            >
              toast สำเร็จ
            </button>
            <button
              type="button"
              onClick={() => setToast({ message: 'กรอก UID ไม่ถูกต้อง', tone: 'danger' })}
              className="inline-flex min-h-11 items-center rounded-control border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-mute/50"
            >
              toast ผิดพลาด
            </button>
          </div>
        </Section>

        <Section
          title="Cart"
          description="ทดสอบเพิ่มไอดีและบัตรลงตะกร้าโดยตรง — ตัวเลขบน badge ในเมนูจะเปลี่ยนตาม"
        >
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-[13px] text-mute">
              ในตะกร้า {cart.count} ชิ้น · รวม {formatTHB(cart.subtotal)}
            </p>
            <button
              type="button"
              onClick={addDemoAccount}
              className="inline-flex min-h-11 items-center rounded-control border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-mute/50"
            >
              เพิ่มไอดีตัวอย่าง
            </button>
            <button
              type="button"
              onClick={addDemoVoucher}
              className="inline-flex min-h-11 items-center rounded-control border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-mute/50"
            >
              เพิ่มบัตร ฿500
            </button>
            <button
              type="button"
              onClick={clearDemoCart}
              className="inline-flex min-h-11 items-center rounded-control px-4 text-sm font-medium text-mute transition-colors hover:text-ink"
            >
              ล้างตะกร้า
            </button>
          </div>
        </Section>

        <Section
          title="TopUpFlow"
          description="โฟลว์ 7 ขั้นตอน — ปุ่มตรวจสอบจะโฟกัสช่องแรกที่ยังผิด แล้วจึงเปิด dialog (ตัวอย่างที่ 2–4 ซ่อนแถบสรุปมือถือเพื่อไม่ให้ซ้อนกัน)"
        >
          <div className="space-y-8">
            <Preview title="ROV — UID ตัวเลข">
              <TopUpFlow initialGame={rov} />
            </Preview>
            <Preview title="ยังไม่เลือกเกม">
              <TopUpFlow showMobileBar={false} />
            </Preview>
            <Preview title="Valorant — Riot ID + เซิร์ฟเวอร์">
              <TopUpFlow initialGame={VALORANT} showMobileBar={false} />
            </Preview>
            <Preview title="Roblox — Username">
              <TopUpFlow initialGame={ROBLOX} showMobileBar={false} />
            </Preview>
          </div>
        </Section>
      </div>

      <ConfirmDialog
        open={dialog === 'plain'}
        title="ยืนยันคำสั่งซื้อ"
        description="ตรวจสอบรายละเอียดก่อนชำระเงิน"
        onClose={() => setDialog(null)}
        onConfirm={confirmMockOrder}
      >
        <OrderRows />
      </ConfirmDialog>

      <ConfirmDialog
        open={dialog === 'warning'}
        title="ยืนยันคำสั่งซื้อ"
        description="ตรวจสอบรายละเอียดก่อนชำระเงิน"
        warning="UID ผิดจะเติมเข้าบัญชีอื่น และคืนเงินไม่ได้"
        onClose={() => setDialog(null)}
        onConfirm={confirmMockOrder}
      >
        <OrderRows />
      </ConfirmDialog>

      <Toast
        open={toast !== null}
        message={toast?.message ?? ''}
        tone={toast?.tone}
        action={
          toast?.tone === 'success' ? (
            <Link to="/cart" className="self-center text-[13px] font-medium text-accent hover:text-accent-hover">
              ไปที่ตะกร้า
            </Link>
          ) : undefined
        }
        onClose={() => setToast(null)}
      />
    </PageShell>
  )
}

function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <section className="border-t border-line pt-6 first:border-t-0 first:pt-0">
      <h2 className="font-display text-base font-medium text-ink">{title}</h2>
      {description && <p className="mt-1 text-[13px] text-mute">{description}</p>}
      <div className="mt-4">{children}</div>
    </section>
  )
}

function Preview({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-[13px] font-medium text-mute">{title}</h3>
      <div className="mt-2">{children}</div>
    </div>
  )
}

function OrderRows() {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[13px]">
      <dt className="text-mute">เกม</dt>
      <dd className="text-ink">ROV</dd>
      <dt className="text-mute">UID</dt>
      <dd className="font-display text-ink tabular-nums">123456789</dd>
      <dt className="text-mute">แพ็กเกจ</dt>
      <dd className="text-ink">170 เพชร</dd>
      <dt className="text-mute">ติดต่อ</dt>
      <dd className="text-ink">@mengfan</dd>
      <dt className="text-mute">รวม</dt>
      <dd className="font-display font-semibold text-accent">฿89</dd>
    </dl>
  )
}
