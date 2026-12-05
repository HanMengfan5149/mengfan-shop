import { useEffect, useReducer, type ReactNode } from 'react'
import { getAccount } from '../data/accounts'
import { getVoucher } from '../data/vouchers'
import { MAX_VOUCHER_QUANTITY, cartItemKey } from '../lib/cart'
import {
  cartCount,
  cartReducer,
  cartSubtotal,
  CartContext,
  loadCart,
  saveCart,
  type CartAddResult,
  type CartContextValue,
} from './cartStore'

type CartProviderProps = {
  children: ReactNode
}

export default function CartProvider({ children }: CartProviderProps) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart)

  useEffect(() => {
    saveCart(items)
  }, [items])

  function addAccount(accountId: string): CartAddResult {
    const account = getAccount(accountId)
    if (!account) return { ok: false, message: 'ไม่พบไอดีนี้' }
    if (account.stock <= 0) return { ok: false, message: 'ไอดีนี้สินค้าหมด' }
    if (items.some((item) => item.kind === 'account' && item.accountId === accountId)) {
      return { ok: false, message: 'ไอดีนี้อยู่ในตะกร้าแล้ว' }
    }

    dispatch({ type: 'add-account', accountId })
    return { ok: true, message: 'เพิ่มไอดีลงตะกร้าแล้ว' }
  }

  function addVoucher(voucherId: string, value: number): CartAddResult {
    const voucher = getVoucher(voucherId)
    if (!voucher || !voucher.values.includes(value)) {
      return { ok: false, message: 'ไม่พบมูลค่าบัตรนี้' }
    }

    const existing = items.find(
      (item) => item.kind === 'voucher' && item.voucherId === voucherId && item.value === value,
    )
    if (existing && existing.quantity >= MAX_VOUCHER_QUANTITY) {
      return { ok: false, message: 'จำนวนบัตรในตะกร้าครบแล้ว' }
    }

    dispatch({ type: 'add-voucher', voucherId, value })
    return { ok: true, message: 'เพิ่มบัตรลงตะกร้าแล้ว' }
  }

  const value: CartContextValue = {
    items,
    count: cartCount(items),
    subtotal: cartSubtotal(items),
    addAccount,
    addVoucher,
    setQuantity: (item, quantity) => dispatch({ type: 'set-quantity', item, quantity }),
    removeItem: (item) => dispatch({ type: 'remove', key: cartItemKey(item) }),
    clear: () => dispatch({ type: 'clear' }),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
