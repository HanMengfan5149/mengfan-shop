import { useId } from 'react'
import {
  PRICE_RANGES,
  rankOptionsFor,
  type IdsFilters,
  type PriceRangeKey,
} from '../lib/accountFilters'
import type { Game } from '../types'
import FilterChip from './FilterChip'

type IdsFilterBarProps = {
  filters: IdsFilters
  games: readonly Game[]
  onChange: (patch: Partial<IdsFilters>) => void
}

export default function IdsFilterBar({ filters, games, onChange }: IdsFilterBarProps) {
  const rankId = useId()
  const ranks = rankOptionsFor(filters.game)

  function toggleGame(gameId: string) {
    onChange({ game: filters.game === gameId ? null : gameId, rank: null })
  }

  function togglePrice(price: PriceRangeKey) {
    onChange({ price: filters.price === price ? null : price })
  }

  return (
    <div className="flex flex-col gap-4 border-b border-line pb-5">
      <div>
        <p className="text-[13px] font-medium text-mute">เกม</p>
        <div role="group" aria-label="กรองตามเกม" className="mt-2 flex flex-wrap gap-2">
          <FilterChip active={filters.game === null} onClick={() => onChange({ game: null, rank: null })}>
            ทุกเกม
          </FilterChip>
          {games.map((game) => (
            <FilterChip
              key={game.id}
              active={filters.game === game.id}
              onClick={() => toggleGame(game.id)}
            >
              {game.name}
            </FilterChip>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[13px] font-medium text-mute">ช่วงราคา</p>
        <div role="group" aria-label="กรองตามช่วงราคา" className="mt-2 flex flex-wrap gap-2">
          <FilterChip active={filters.price === null} onClick={() => onChange({ price: null })}>
            ทุกราคา
          </FilterChip>
          {PRICE_RANGES.map((range) => (
            <FilterChip
              key={range.key}
              active={filters.price === range.key}
              onClick={() => togglePrice(range.key)}
            >
              {range.label}
            </FilterChip>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <div>
          <label htmlFor={rankId} className="text-[13px] font-medium text-mute">
            แรงก์
          </label>
          <select
            id={rankId}
            value={filters.rank ?? ''}
            onChange={(event) => onChange({ rank: event.target.value || null })}
            className="mt-2 block min-h-11 w-full min-w-44 rounded-control border border-line bg-surface px-3 text-sm text-ink"
          >
            <option value="">แรงก์ทั้งหมด</option>
            {ranks.map((rank) => (
              <option key={rank} value={rank}>
                {rank}
              </option>
            ))}
          </select>
        </div>

        <FilterChip active={filters.inStock} onClick={() => onChange({ inStock: !filters.inStock })}>
          เหลือพร้อมส่ง
        </FilterChip>
      </div>
    </div>
  )
}
