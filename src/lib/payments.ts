import type { PaymentMethod } from '../types'

export type PaymentMethodOption = {
  readonly id: PaymentMethod
  readonly label: string
  readonly note: string
}

/**
 * Mock payment choices. Never add QR payloads, bank account numbers or
 * anything that looks like a real payment destination.
 */
export const PAYMENT_METHODS: readonly PaymentMethodOption[] = [
  {
    id: 'promptpay',
    label: 'พร้อมเพย์',
    note: 'ยืนยันผ่านแอปธนาคาร (ตัวอย่าง)',
  },
  {
    id: 'bank',
    label: 'โอนผ่านธนาคาร',
    note: 'ไม่มีเลขบัญชีจริงในตัวอย่างนี้',
  },
  {
    id: 'truemoney',
    label: 'TrueMoney Wallet',
    note: 'ชำระผ่านแอป TrueMoney (ตัวอย่าง)',
  },
]

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  promptpay: 'พร้อมเพย์',
  bank: 'โอนผ่านธนาคาร',
  truemoney: 'TrueMoney Wallet',
}

export function paymentMethodLabel(method: PaymentMethod | null | undefined): string {
  return method ? PAYMENT_METHOD_LABELS[method] : '—'
}
