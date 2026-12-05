import { Link, useParams } from 'react-router-dom'
import Badge from '../components/Badge'
import FaqSection from '../components/FaqSection'
import GameIntro from '../components/GameIntro'
import TopUpFlow from '../components/TopUpFlow'
import { getGame } from '../data/games'
import { getGameFaq } from '../data/gameFaq'
import { formatTHB } from '../lib/format'
import { idLabel } from '../lib/validate'

/** `/topup/:gameId` — preselected game, compact game facts and per-game FAQ. */
export default function GameTopup() {
  const { gameId = '' } = useParams()
  const game = getGame(gameId)

  if (!game) {
    return (
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-[13px] font-medium tracking-[0.14em] text-accent">เติมเกม</p>
        <h1 className="mt-3 font-display text-2xl leading-tight font-medium tracking-tight text-ink sm:text-3xl">
          ไม่พบเกมที่ต้องการ
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-mute">
          ลิงก์อาจเก่า หรือชื่อเกมใน URL ไม่ถูกต้อง เลือกเกมจากรายการทั้งหมดแล้วเติมต่อได้เลย
        </p>
        <Link
          to="/topup"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-control bg-accent px-4 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover active:scale-[0.97]"
        >
          กลับไปเลือกเกมทั้งหมด
        </Link>
      </section>
    )
  }

  const prices = game.packs.map((pack) => pack.price)
  const minPrice = Math.min(...prices)
  const maxPrice = Math.max(...prices)

  return (
    <div>
      <GameIntro game={game} />

      <section className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6 sm:pb-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <TopUpFlow key={game.id} initialGame={game} reserveMobileBarSpace={false} />
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-card border border-line bg-surface p-4">
              <h2 className="font-display text-base font-medium text-ink">ข้อมูลเกม</h2>
              <dl className="mt-3 space-y-2">
                <FactRow label="สกุลเงิน" value={game.currency} />
                <FactRow label="ประเภทไอดี" value={idLabel(game)} />
                <FactRow
                  label="เซิร์ฟเวอร์"
                  value={game.needsServer ? (game.servers ?? []).join(' · ') : 'ไม่ต้องระบุ'}
                />
              </dl>

              <div className="mt-4 border-t border-line pt-4">
                <h2 className="font-display text-base font-medium text-ink">แพ็กเกจ</h2>
                <dl className="mt-3 space-y-2">
                  <FactRow label="จำนวน" value={`${game.packs.length} แพ็กเกจ`} />
                  <FactRow
                    label="ช่วงราคา"
                    value={`${formatTHB(minPrice)} – ${formatTHB(maxPrice)}`}
                  />
                </dl>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <FaqSection
        items={getGameFaq(game)}
        id="game-faq"
        title={`คำถามที่พบบ่อยเกี่ยวกับ ${game.name}`}
        description="ตอบจากข้อมูลเกมในร้านชุดตัวอย่างเท่านั้น"
        badge={<Badge>ข้อมูลตัวอย่าง</Badge>}
      />
    </div>
  )
}

function FactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="shrink-0 text-[13px] text-mute">{label}</dt>
      <dd className="min-w-0 text-end text-[13px] break-words text-ink">{value}</dd>
    </div>
  )
}
