import { getAccount } from '../data/accounts'
import { getGame } from '../data/games'
import { getVoucher } from '../data/vouchers'
import type { CartItem, Order, PaymentMethod } from '../types'
import { formatTHB } from './format'
import { createOrderId } from './orders'

export const MAX_VOUCHER_QUANTITY = 99

export type ResolvedCartLine = {
  readonly key: string
  readonly item: CartItem
  readonly title: string
  readonly detail: string
  readonly unitPrice: number
  readonly maxQuantity: number
  readonly lineTotal: number
}

export function cartItemKey(item: CartItem): string {
  return item.kind === 'account'
    ? `account:${item.accountId}`
    : `voucher:${item.voucherId}:${item.value}`
}

export function cartUnitPrice(item: CartItem): number {
  if (item.kind === 'account') return getAccount(item.accountId)?.price ?? 0
  return item.value
}

export function maxQuantityFor(item: CartItem): number {
  return item.kind === 'account' ? 1 : MAX_VOUCHER_QUANTITY
}

/** Resolve persisted ids against current mock data; prices are never stored. */
export function resolveCart(items: readonly CartItem[]): ResolvedCartLine[] {
  const lines: ResolvedCartLine[] = []

  for (const item of items) {
    if (item.kind === 'account') {
      const account = getAccount(item.accountId)
      if (!account) continue

      const game = getGame(account.gameId)
      const unitPrice = account.price
      lines.push({
        key: cartItemKey(item),
        item,
        title: account.title,
        detail: `${game?.name ?? 'ไม่ระบุเกม'} · เหลือ ${account.stock} ชิ้น`,
        unitPrice,
        maxQuantity: 1,
        lineTotal: unitPrice * item.quantity,
      })
      continue
    }

    const voucher = getVoucher(item.voucherId)
    if (!voucher || !voucher.values.includes(item.value)) continue

    const unitPrice = item.value
    lines.push({
      key: cartItemKey(item),
      item,
      title: `${voucher.name} ${formatTHB(item.value)}`,
      detail: 'บัตรของขวัญ / กิฟต์การ์ด',
      unitPrice,
      maxQuantity: MAX_VOUCHER_QUANTITY,
      lineTotal: unitPrice * item.quantity,
    })
  }

  return lines
}

/**
 * A mixed cart becomes one typed order per kind, so every stored order keeps
 * exactly the topup | account | voucher type used by /orders.
 */
export function buildCartOrders(
  items: readonly CartItem[],
  paymentMethod: PaymentMethod,
): Order[] {
  const lines = resolveCart(items)
  const createdAt = new Date().toISOString()

  return (['account', 'voucher'] as const).flatMap((type) => {
    const group = lines.filter((line) => line.item.kind === type)
    if (group.length === 0) return []

    return [
      {
        id: createOrderId(),
        type,
        createdAt,
        paymentMethod,
        total: group.reduce((sum, line) => sum + line.lineTotal, 0),
        items: group.map((line) => ({
          label: line.title,
          detail: line.detail,
          quantity: line.item.quantity,
          unitPrice: line.unitPrice,
        })),
      },
    ]
  })
}
