import { Link } from 'react-router-dom'
import { GAME_CATEGORY_LABELS } from '../data/games'
import type { Game } from '../types'
import ArtSlot from './ArtSlot'
import Badge from './Badge'

type GameIntroProps = {
  game: Game
}

/**
 * Game header for `/topup/:gameId`. Mobile keeps a 72px cover next to the
 * title so the flow starts immediately; the large 3:4 cover is desktop only.
 */
export default function GameIntro({ game }: GameIntroProps) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pt-6 pb-8 sm:px-6">
      <nav aria-label="เส้นทาง" className="text-[13px] text-mute">
        <Link to="/" className="transition-colors hover:text-ink">
          หน้าแรก
        </Link>
        <span aria-hidden="true" className="px-1.5">
          /
        </span>
        <Link to="/topup" className="transition-colors hover:text-ink">
          เติมเกม
        </Link>
        <span aria-hidden="true" className="px-1.5">
          /
        </span>
        <span aria-current="page" className="text-ink">
          {game.name}
        </span>
      </nav>

      <div className="mt-5 md:grid md:grid-cols-12 md:items-start md:gap-8">
        <div className="hidden md:col-span-3 md:block lg:col-span-2">
          <ArtSlot ratio="3/4" label="ภาพปก 3:4" />
        </div>

        <div className="flex items-start gap-3 md:col-span-9 md:block lg:col-span-10">
          <div className="w-[72px] shrink-0 md:hidden">
            <ArtSlot ratio="3/4" label="ภาพปก" />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-2xl leading-tight font-medium tracking-tight break-words text-ink sm:text-3xl">
                {game.name}
              </h1>
              <Badge>{GAME_CATEGORY_LABELS[game.category]}</Badge>
            </div>
            <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-mute sm:text-sm">
              เลือกแพ็กเกจ กรอกข้อมูลบัญชี แล้วตรวจสอบรายละเอียดก่อนชำระเงิน
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
