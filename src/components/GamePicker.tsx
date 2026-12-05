import { useId, useState, type RefObject } from 'react'
import { GAME_CATEGORIES, GAMES } from '../data/games'
import type { Game } from '../types'
import FilterChip from './FilterChip'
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

const CATEGORY_LABELS: Record<Game['category'], string> = {
  MOBA: 'MOBA',
  FPS: 'FPS',
  RPG: 'RPG',
  'Battle Royale': 'แบทเทิลรอยัล',
  Sandbox: 'แซนด์บ็อกซ์',
}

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

  /** Opening must not drop keyboard focus: the action button unmounts. */
  function openPicker() {
    onOpenChange(true)
    requestAnimationFrame(() => searchInputRef.current?.focus())
  }

  return (
    <section>
      <StepHeader
        step={1}
        title="เลือกเกม"
        description={open ? 'ค้นหาหรือเลือกจากหมวดหมู่' : undefined}
        action={
          open ? undefined : (
            <button
              type="button"
              onClick={openPicker}
              className="inline-flex min-h-11 items-center text-[13px] font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
            >
              เปลี่ยนเกม
            </button>
          )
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
            <p className="text-[13px] text-mute">{CATEGORY_LABELS[selected.category]}</p>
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
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ค้นหาชื่อเกม"
              className="min-h-11 w-full rounded-control border border-line bg-surface px-3 text-sm text-ink placeholder:text-mute focus:border-mute/60"
            />
          </div>

          <div role="group" aria-label="หมวดหมู่เกม" className="flex flex-wrap gap-2">
            <FilterChip active={category === null} onClick={() => setCategory(null)}>
              ทั้งหมด
            </FilterChip>
            {GAME_CATEGORIES.map((item) => (
              <FilterChip key={item} active={category === item} onClick={() => setCategory(item)}>
                {CATEGORY_LABELS[item]}
              </FilterChip>
            ))}
          </div>

          {visible.length === 0 ? (
            <p className="rounded-control border border-line bg-surface px-3 py-4 text-[13px] text-mute">
              ไม่พบเกมที่ค้นหา ลองพิมพ์ชื่อเกมหรือชื่อย่อ
            </p>
          ) : (
            <div role="group" aria-label="รายชื่อเกม" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {visible.map((game) => {
                const isSelected = selected?.id === game.id
                return (
                  <button
                    key={game.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelect(game)}
                    className={`min-h-11 rounded-control border-2 px-3 py-2 text-start transition-colors duration-150 active:scale-[0.97] ${
                      isSelected
                        ? 'border-accent bg-surface-2 text-ink'
                        : 'border-line bg-surface text-ink hover:border-mute/50 hover:bg-surface-2'
                    }`}
                  >
                    <span className="block truncate text-sm font-medium">{game.name}</span>
                    <span className="block text-[13px] text-mute">
                      {CATEGORY_LABELS[game.category]}
                    </span>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      )}
    </section>
  )
}
