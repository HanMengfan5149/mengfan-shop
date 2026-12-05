import { createContext } from 'react'
import { getAccount } from '../data/accounts'
import { getVoucher } from '../data/vouchers'
import { cartItemKey, cartUnitPrice, maxQuantityFor } from '../lib/cart'
import type { CartItem } from '../types'

export const CART_STORAGE_KEY = 'mengfan.cart.v1'

export type CartAddResult = { readonly ok: boolean; readonly message: string }

export type CartContextValue = {
  readonly items: CartItem[]
  readonly count: number
  readonly subtotal: number
  readonly addAccount: (accountId: string) => CartAddResult
  readonly addVoucher: (voucherId: string, value: number) => CartAddResult
  readonly setQuantity: (item: CartItem, quantity: number) => void
  readonly removeItem: (item: CartItem) => void
  readonly clear: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)

function clampQuantity(item: CartItem, quantity: number): number {
  const max = maxQuantityFor(item)
  const safe = Number.isFinite(quantity) ? Math.trunc(quantity) : 1
  return Math.min(max, Math.max(1, safe))
}

function parseStoredItem(value: unknown): CartItem | null {
  if (typeof value !== 'object' || value === null) return null
  const record = value as Record<string, unknown>

  if (record.kind === 'account') {
    if (typeof record.accountId !== 'string') return null
    const account = getAccount(record.accountId)
    if (!account || account.stock <= 0) return null
    return { kind: 'account', accountId: account.id, quantity: 1 }
  }

  if (record.kind === 'voucher') {
    if (typeof record.voucherId !== 'string' || typeof record.value !== 'number') return null
    const voucher = getVoucher(record.voucherId)
    if (!voucher || !voucher.values.includes(record.value)) return null

    const rawQuantity = typeof record.quantity === 'number' ? record.quantity : 1
    return {
      kind: 'voucher',
      voucherId: record.voucherId,
      value: record.value,
      quantity: clampQuantity(
        { kind: 'voucher', voucherId: record.voucherId, value: record.value, quantity: 1 },
        rawQuantity,
      ),
    }
  }

  return null
}

/** Storage is untrusted: drop unknown, stale, sold-out or duplicated lines. */
export function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []

    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    const merged = new Map<string, CartItem>()
    for (const entry of parsed) {
      const item = parseStoredItem(entry)
      if (!item) continue

      const key = cartItemKey(item)
      const existing = merged.get(key)
      if (!existing) {
        merged.set(key, item)
      } else if (existing.kind === 'voucher' && item.kind === 'voucher') {
        merged.set(key, {
          ...existing,
          quantity: clampQuantity(existing, existing.quantity + item.quantity),
        })
      }
    }

    return [...merged.values()]
  } catch {
    return []
  }
}

/** Best-effort persistence; private mode or quota errors stay in memory. */
export function saveCart(items: readonly CartItem[]): void {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Ignore storage failures: the in-memory cart still works.
  }
}

type CartAction =
  | { type: 'add-account'; accountId: string }
  | { type: 'add-voucher'; voucherId: string; value: number }
  | { type: 'set-quantity'; item: CartItem; quantity: number }
  | { type: 'remove'; key: string }
  | { type: 'clear' }

export function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'add-account': {
      if (state.some((item) => item.kind === 'account' && item.accountId === action.accountId)) {
        return state
      }
      return [...state, { kind: 'account', accountId: action.accountId, quantity: 1 }]
    }

    case 'add-voucher': {
      const key = cartItemKey({
        kind: 'voucher',
        voucherId: action.voucherId,
        value: action.value,
        quantity: 1,
      })
      let found = false
      const next = state.map((item) => {
        if (cartItemKey(item) !== key || item.kind !== 'voucher') return item
        found = true
        return { ...item, quantity: clampQuantity(item, item.quantity + 1) }
      })

      if (found) return next

      return [
        ...state,
        { kind: 'voucher', voucherId: action.voucherId, value: action.value, quantity: 1 },
      ]
    }

    case 'set-quantity': {
      const key = cartItemKey(action.item)
      return state.map((item) => {
        if (cartItemKey(item) !== key || item.kind !== 'voucher') return item
        return { ...item, quantity: clampQuantity(item, action.quantity) }
      })
    }

    case 'remove':
      return state.filter((item) => cartItemKey(item) !== action.key)

    case 'clear':
      return []

    default:
      return state
  }
}

export function cartCount(items: readonly CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0)
}

export function cartSubtotal(items: readonly CartItem[]): number {
  return items.reduce((sum, item) => sum + cartUnitPrice(item) * item.quantity, 0)
}
