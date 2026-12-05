import { useId, useRef, useState } from 'react'
import FilterChip from '../components/FilterChip'
import GameCard from '../components/GameCard'
import { GAME_CATEGORIES, GAME_CATEGORY_LABELS, GAMES } from '../data/games'
import { POPULAR_GAMES } from '../data/home'
import type { Game } from '../types'

const POPULAR_BADGES = new Map(
  POPULAR_GAMES.map((entry) => [entry.id, entry.badge] as const),
)

/** Full catalogue: search, category chips and a 12-game grid (6/4/3 full rows). */
export default function Topup() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Game['category'] | null>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const searchId = useId()

  const needle = query.trim().toLowerCase()
  const visible = GAMES.filter((game) => {
    if (category !== null && game.category !== category) return false
    if (needle === '') return true
    return (
      game.name.toLowerCase().includes(needle) ||
      (game.aliases?.some((alias) => alias.toLowerCase().includes(needle)) ?? false)
    )
  })
  const filtering = needle !== '' || category !== null

  function clearFilters() {
    setQuery('')
    setCategory(null)
    searchRef.current?.focus()
  }

  return (
    <div>
      <section className="border-b border-line bg-surface/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
          <p className="text-[13px] font-medium tracking-[0.14em] text-accent">เติมเกม</p>
          <h1 className="mt-3 font-display text-2xl leading-tight font-medium tracking-tight text-ink sm:text-3xl">
            เลือกเกมที่ต้องการเติม
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mute sm:text-base">
            เลือกเกม ดูราคาเริ่มต้น แล้วเติมด้วย UID ไม่ต้องล็อกอิน
          </p>
          <p className="mt-4 text-[13px] text-mute">
            {GAMES.length} เกม · ไม่ต้องล็อกอิน · ไม่ขอรหัสผ่านเกม
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="flex flex-col gap-4 border-b border-line pb-4">
          <div>
            <label htmlFor={searchId} className="sr-only">
              ค้นหาเกม
            </label>
            <input
              id={searchId}
              ref={searchRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ค้นหาชื่อเกม หรือชื่อย่อ"
              className="min-h-11 w-full rounded-control border border-line bg-surface px-3 text-sm text-ink placeholder:text-mute focus:border-mute/60 sm:max-w-sm"
            />
          </div>

          <div role="group" aria-label="หมวดหมู่เกม" className="flex flex-wrap gap-2">
            <FilterChip active={category === null} onClick={() => setCategory(null)}>
              ทั้งหมด
            </FilterChip>
            {GAME_CATEGORIES.map((item) => (
              <FilterChip key={item} active={category === item} onClick={() => setCategory(item)}>
                {GAME_CATEGORY_LABELS[item]}
              </FilterChip>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-[13px] text-mute">
            {filtering ? `พบ ${visible.length} เกม` : `เกมทั้งหมด ${visible.length} เกม`}
          </p>
          {filtering && visible.length > 0 && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex min-h-11 items-center text-[13px] font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
            >
              ล้างตัวกรอง
            </button>
          )}
        </div>

        {visible.length === 0 ? (
          <div className="mt-4 rounded-card border border-line bg-surface px-4 py-8 text-center">
            <p className="text-sm font-medium text-ink">ไม่พบเกมที่ค้นหา</p>
            <p className="mt-1 text-[13px] text-mute">
              ลองพิมพ์ชื่อเกม ชื่อย่อ หรือเลือกหมวดหมู่อื่น
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 inline-flex min-h-11 items-center justify-center rounded-control bg-accent px-4 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover active:scale-[0.97]"
            >
              ล้างตัวกรอง
            </button>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {visible.map((game) => (
              <GameCard key={game.id} game={game} badge={POPULAR_BADGES.get(game.id)} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
