import type { Order, OrderItem, OrderType, PaymentMethod } from '../types'

const ORDERS_KEY = 'mengfan.orders.v1'
const MAX_ORDERS = 50
const ORDER_TYPES: readonly OrderType[] = ['topup', 'account', 'voucher']
const PAYMENT_METHODS: readonly PaymentMethod[] = ['promptpay', 'bank', 'truemoney']

export const ORDER_TYPE_LABELS: Record<OrderType, string> = {
  topup: 'เติมเกม',
  account: 'ไอดีเกม',
  voucher: 'บัตรของขวัญ',
}

function isPaymentMethod(value: unknown): value is PaymentMethod {
  return typeof value === 'string' && PAYMENT_METHODS.includes(value as PaymentMethod)
}

function isOrderItem(value: unknown): value is OrderItem {
  if (typeof value !== 'object' || value === null) return false
  const item = value as Partial<OrderItem>

  return (
    typeof item.label === 'string' &&
    (item.detail === undefined || typeof item.detail === 'string') &&
    typeof item.quantity === 'number' &&
    Number.isFinite(item.quantity) &&
    item.quantity > 0 &&
    typeof item.unitPrice === 'number' &&
    Number.isFinite(item.unitPrice) &&
    item.unitPrice >= 0
  )
}

function isOrder(value: unknown): value is Order {
  if (typeof value !== 'object' || value === null) return false
  const order = value as Partial<Order>

  return (
    typeof order.id === 'string' &&
    typeof order.type === 'string' &&
    ORDER_TYPES.includes(order.type as OrderType) &&
    typeof order.createdAt === 'string' &&
    isPaymentMethod(order.paymentMethod) &&
    typeof order.total === 'number' &&
    Number.isFinite(order.total) &&
    Array.isArray(order.items) &&
    order.items.length > 0 &&
    order.items.every(isOrderItem) &&
    (order.contact === undefined || typeof order.contact === 'string')
  )
}

/** Returns an empty list when storage is empty, blocked or corrupted. */
export function loadOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY)
    if (!raw) return []

    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isOrder).slice(0, MAX_ORDERS)
  } catch {
    return []
  }
}

/** Best-effort mock persistence; storage failures must not break checkout. */
export function saveOrder(order: Order): boolean {
  try {
    const next = [order, ...loadOrders()].slice(0, MAX_ORDERS)
    localStorage.setItem(ORDERS_KEY, JSON.stringify(next))
    return true
  } catch {
    return false
  }
}

export function createOrderId(): string {
  const stamp = Date.now().toString().slice(-8)
  const salt = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `MF-${stamp}${salt}`
}
