import { ACCOUNTS } from '../data/accounts'
import { GAMES } from '../data/games'
import type { Account, Game } from '../types'

/**
 * Price buckets are contiguous and non-overlapping:
 * 0–999, 1,000–2,999, 3,000–5,999, 6,000+.
 * Every current listing falls into exactly one bucket.
 */
export type PriceRangeKey = 'under-1000' | '1000-2999' | '3000-5999' | '6000-plus'

export type SortKey = 'newest' | 'price-asc' | 'price-desc'

export type IdsFilters = {
  game: string | null
  price: PriceRangeKey | null
  rank: string | null
  inStock: boolean
  sort: SortKey
}

export type PriceRange = {
  key: PriceRangeKey
  label: string
  min: number
  max: number
}

export const PRICE_RANGES: readonly PriceRange[] = [
  { key: 'under-1000', label: 'ต่ำกว่า ฿1,000', min: 0, max: 999 },
  { key: '1000-2999', label: '฿1,000–2,999', min: 1000, max: 2999 },
  { key: '3000-5999', label: '฿3,000–5,999', min: 3000, max: 5999 },
  { key: '6000-plus', label: '฿6,000 ขึ้นไป', min: 6000, max: Number.POSITIVE_INFINITY },
]

export const SORT_OPTIONS: readonly { key: SortKey; label: string }[] = [
  { key: 'newest', label: 'ใหม่ล่าสุด' },
  { key: 'price-asc', label: 'ราคาต่ำ–สูง' },
  { key: 'price-desc', label: 'ราคาสูง–ต่ำ' },
]

export const DEFAULT_SORT: SortKey = 'newest'

const PRICE_KEYS = new Set<string>(PRICE_RANGES.map((range) => range.key))
const SORT_KEYS = new Set<string>(SORT_OPTIONS.map((option) => option.key))
const GAME_IDS = new Set<string>(ACCOUNTS.map((account) => account.gameId))

export const ACCOUNT_GAME_OPTIONS: readonly Game[] = GAMES.filter((game) => GAME_IDS.has(game.id))

/** Rank options are scoped to the selected game so combinations stay valid. */
export function rankOptionsFor(gameId: string | null): string[] {
  const ranks = ACCOUNTS.filter((account) => gameId === null || account.gameId === gameId)
    .flatMap((account) => (account.rank ? [account.rank] : []))
    .filter((rank, index, list) => list.indexOf(rank) === index)

  return ranks.sort((a, b) => a.localeCompare(b, 'en'))
}

export function parseIdsFilters(params: URLSearchParams): IdsFilters {
  const rawGame = params.get('game')
  const rawPrice = params.get('price')
  const rawRank = params.get('rank')?.trim() ?? ''
  const rawSort = params.get('sort')

  const game = rawGame && GAME_IDS.has(rawGame) ? rawGame : null
  const price = rawPrice && PRICE_KEYS.has(rawPrice) ? (rawPrice as PriceRangeKey) : null
  const rank = rawRank && rankOptionsFor(game).includes(rawRank) ? rawRank : null
  const sort = rawSort && SORT_KEYS.has(rawSort) ? (rawSort as SortKey) : DEFAULT_SORT

  return {
    game,
    price,
    rank,
    inStock: params.get('stock') === '1',
    sort,
  }
}

/** Merge a patch into the URL while keeping unknown params untouched. */
export function applyIdsFilters(
  params: URLSearchParams,
  patch: Partial<IdsFilters>,
): URLSearchParams {
  const next = parseIdsFilters(params)
  const merged: IdsFilters = { ...next, ...patch }
  const search = new URLSearchParams(params)

  if (merged.game) search.set('game', merged.game)
  else search.delete('game')

  if (merged.price) search.set('price', merged.price)
  else search.delete('price')

  if (merged.rank) search.set('rank', merged.rank)
  else search.delete('rank')

  if (merged.inStock) search.set('stock', '1')
  else search.delete('stock')

  if (merged.sort === DEFAULT_SORT) search.delete('sort')
  else search.set('sort', merged.sort)

  return search
}

export function hasActiveFilters(filters: IdsFilters): boolean {
  return filters.game !== null || filters.price !== null || filters.rank !== null || filters.inStock
}

export function filterAccounts(
  accounts: readonly Account[],
  filters: IdsFilters,
): Account[] {
  return accounts.filter((account) => {
    if (filters.game && account.gameId !== filters.game) return false

    if (filters.price) {
      const range = PRICE_RANGES.find((item) => item.key === filters.price)
      if (range && (account.price < range.min || account.price > range.max)) return false
    }

    if (filters.rank && account.rank !== filters.rank) return false
    if (filters.inStock && account.stock <= 0) return false

    return true
  })
}

export function sortAccounts(accounts: readonly Account[], sort: SortKey): Account[] {
  const sorted = [...accounts]

  sorted.sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price || a.id.localeCompare(b.id)
    if (sort === 'price-desc') return b.price - a.price || a.id.localeCompare(b.id)

    const newest = Date.parse(b.listedAt) - Date.parse(a.listedAt)
    return newest || a.id.localeCompare(b.id)
  })

  return sorted
}
