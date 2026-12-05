/** Thai price and number helpers. Every price in the shop is whole baht. */

const numberFormat = new Intl.NumberFormat('th-TH')

const bahtFormat = new Intl.NumberFormat('th-TH', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

/** `1290` -> `฿1,290` */
export function formatTHB(value: number): string {
  return `฿${bahtFormat.format(value)}`
}

/** `1290` -> `1,290` (in-game currency amounts, no baht sign) */
export function formatNumber(value: number): string {
  return numberFormat.format(value)
}

/** `15` -> `ประมาณ 15 นาที` */
export function formatDelivery(minutes: number): string {
  return `ประมาณ ${minutes} นาที`
}

const dateFormat = new Intl.DateTimeFormat('th-TH', { dateStyle: 'medium' })

const dateTimeFormat = new Intl.DateTimeFormat('th-TH', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

/** ISO timestamp -> Thai date, or `—` when the value is invalid. */
export function formatDate(iso: string): string {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? '—' : dateFormat.format(date)
}

/** ISO timestamp -> Thai date + time, or `—` when the value is invalid. */
export function formatDateTime(iso: string): string {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? '—' : dateTimeFormat.format(date)
}
