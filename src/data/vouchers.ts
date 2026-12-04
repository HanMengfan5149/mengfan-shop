import type { Voucher } from '../types'

/** Gift cards / top-up cards. Values are face values in baht. */
export const VOUCHERS: readonly Voucher[] = [
  {
    id: 'steam-wallet',
    name: 'Steam Wallet',
    values: [300, 500, 1000, 2000, 3000],
  },
  {
    id: 'google-play',
    name: 'Google Play',
    values: [100, 300, 500, 1000, 1500],
  },
  {
    id: 'garena-shells',
    name: 'Garena Shells',
    values: [100, 300, 500, 1000],
  },
  {
    id: 'razer-gold',
    name: 'Razer Gold',
    values: [100, 300, 500, 1000, 2000],
  },
  {
    id: 'apple-gift-card',
    name: 'Apple Gift Card',
    values: [500, 1000, 2000, 3000],
  },
  {
    id: 'truemoney',
    name: 'TrueMoney Card',
    values: [50, 100, 300, 500, 1000],
  },
]

export function getVoucher(id: string): Voucher | undefined {
  return VOUCHERS.find((voucher) => voucher.id === id)
}
