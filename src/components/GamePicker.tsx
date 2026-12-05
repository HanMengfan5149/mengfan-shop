import { useId, useState, type RefObject } from 'react'
import { GAME_CATEGORIES, GAME_CATEGORY_LABELS, GAMES, getGame } from '../data/games'
import { POPULAR_GAMES } from '../data/home'
import type { Game } from '../types'
import FilterChip from './FilterChip'
import GameGrid from './GameGrid'
import StepHeader from './StepHeader'

type GamePickerProps = {
  selected: Game | null
  onSelect: (game: Game) => void
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Focused when the flow asks the user to pick a game. */
  searchInputRef: RefObject<HTMLInputElement | null>
  error?: string | null
}

/** First six popular games shown before the full catalogue is expanded. */
const POPULAR = POPULAR_GAMES.slice(0, 6).flatMap((entry) => {
  const game = getGame(entry.id)
  return game ? [game] : []
})

/** Step 1: search + category chips + a compact game grid. */
export default function GamePicker({
  selected,
  onSelect,
  open,
  onOpenChange,
  searchInputRef,
  error,
}: GamePickerProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Game['category'] | null>(null)
  const [expanded, setExpanded] = useState(false)
  const searchId = useId()

  const compact = !expanded
  const needle = query.trim().toLowerCase()
  const visible = GAMES.filter((game) => {
    if (category !== null && game.category !== category) return false
    if (needle === '') return true
    return (
      game.name.toLowerCase().includes(needle) ||
      (game.aliases?.some((alias) => alias.toLowerCase().includes(needle)) ?? false)
    )
  })

  function expandPicker() {
    setExpanded(true)
    requestAnimationFrame(() => searchInputRef.current?.focus())
  }

  /** Opening must not drop keyboard focus: the action button unmounts. */
  function openPicker() {
    onOpenChange(true)
    expandPicker()
  }

  return (
    <section>
      <StepHeader
        step={1}
        title="เลือกเกม"
        description={open ? (compact ? 'เลือกจากเกมยอดนิยม' : 'ค้นหาหรือเลือกจากหมวดหมู่') : undefined}
        action={
          !open ? (
            <button
              type="button"
              onClick={openPicker}
              className="inline-flex min-h-11 items-center text-[13px] font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
            >
              เปลี่ยนเกม
            </button>
          ) : compact ? (
            <button
              type="button"
              onClick={expandPicker}
              className="inline-flex min-h-11 items-center text-[13px] font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
            >
              ดูเกมทั้งหมด
            </button>
          ) : undefined
        }
      />

      {error && (
        <p role="alert" className="mt-2 text-[13px] text-danger">
          {error}
        </p>
      )}

      {!open && selected ? (
        <div className="mt-3 flex items-center justify-between gap-3 rounded-control border border-line bg-surface px-3 py-2">
          <div className="min-w-0">
            <p className="truncate font-display text-base font-medium text-ink">{selected.name}</p>
            <p className="text-[13px] text-mute">{GAME_CATEGORY_LABELS[selected.category]}</p>
          </div>
          <span className="shrink-0 text-[13px] text-mute">{selected.currency}</span>
        </div>
      ) : (
        <div className="mt-3 space-y-3">
          <div>
            <label htmlFor={searchId} className="sr-only">
              ค้นหาเกม
            </label>
            <input
              id={searchId}
              ref={searchInputRef}
              type="search"
              value={query}
              onFocus={() => setExpanded(true)}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ค้นหาชื่อเกม"
              className="min-h-11 w-full rounded-control border border-line bg-surface px-3 text-sm text-ink placeholder:text-mute focus:border-mute/60"
            />
          </div>

          {!compact && (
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
          )}

          {compact ? (
            <GameGrid games={POPULAR} selectedId={selected?.id} onSelect={onSelect} />
          ) : visible.length === 0 ? (
            <p className="rounded-control border border-line bg-surface px-3 py-4 text-[13px] text-mute">
              ไม่พบเกมที่ค้นหา ลองพิมพ์ชื่อเกมหรือชื่อย่อ
            </p>
          ) : (
            <GameGrid games={visible} selectedId={selected?.id} onSelect={onSelect} />
          )}
        </div>
      )}
    </section>
  )
}
