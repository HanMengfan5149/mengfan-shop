/** Shared mock-data shapes. All prices are whole Thai baht (THB). */

export type GameCategory =
  | 'MOBA'
  | 'FPS'
  | 'RPG'
  | 'Battle Royale'
  | 'Sandbox'

/**
 * How the game identifies a player.
 * - `numeric`  : plain digits (ROV, Free Fire, ...), range = uidMin..uidMax
 * - `riot-id`  : Riot format `Name#Tag`, tag is 3-5 characters
 * - `username` : login username (Roblox), 3-20 chars, letters/digits/underscore
 */
export type IdKind = 'numeric' | 'riot-id' | 'username'

export type Pack = {
  readonly amount: number
  readonly price: number
  readonly bonus?: number
}

export type Game = {
  readonly id: string
  readonly name: string
  /** Thai names and common abbreviations used for search only, never displayed. */
  readonly aliases?: readonly string[]
  readonly currency: string
  readonly category: GameCategory
  readonly idKind: IdKind
  readonly needsServer: boolean
  readonly servers?: readonly string[]
  /** Digit range for `idKind: 'numeric'` only. */
  readonly uidMin: number
  readonly uidMax: number
  /** Thai help text: where the player finds this ID in the game. */
  readonly uidHelp: string
  readonly packs: readonly Pack[]
}

export type Account = {
  readonly id: string
  readonly gameId: string
  readonly title: string
  readonly price: number
  readonly rank?: string
  /** Max 3 items in the UI (DESIGN.md). */
  readonly highlights: readonly string[]
  readonly stock: number
  readonly warrantyDays: number
  readonly deliveryMinutes: number
  /** ISO timestamp used by the marketplace "newest" sort. */
  readonly listedAt: string
  readonly verifiedChecklist: readonly string[]
}

export type Voucher = {
  readonly id: string
  readonly name: string
  readonly values: readonly number[]
}

/** Mock-only payment choices. No real payment integration exists. */
export type PaymentMethod = 'promptpay' | 'bank' | 'truemoney'

/**
 * Cart lines persist ids, face values and quantities only.
 * Prices are always resolved from the current mock data.
 * Account listings are one-off items, so their quantity is always 1.
 */
export type CartItem =
  | {
      readonly kind: 'account'
      readonly accountId: string
      readonly quantity: 1
    }
  | {
      readonly kind: 'voucher'
      readonly voucherId: string
      readonly value: number
      readonly quantity: number
    }

export type OrderType = 'topup' | 'account' | 'voucher'

export type OrderItem = {
  readonly label: string
  readonly detail?: string
  readonly quantity: number
  readonly unitPrice: number
}

/** Saved to localStorage by top-up checkout and cart checkout. */
export type Order = {
  readonly id: string
  readonly type: OrderType
  readonly createdAt: string
  readonly paymentMethod: PaymentMethod
  readonly total: number
  readonly items: readonly OrderItem[]
  readonly contact?: string
}
