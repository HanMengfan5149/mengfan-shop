import { formatNumber, formatTHB } from '../lib/format'
import { paymentMethodLabel } from '../lib/payments'
import { idLabel } from '../lib/validate'
import type { Game, Pack, PaymentMethod } from '../types'
import ConfirmDialog from './ConfirmDialog'

type TopUpConfirmProps = {
  open: boolean
  game: Game | null
  uid: string
  server: string
  pack: Pack | null
  contact: string
  total: number | null
  paymentMethod: PaymentMethod | null
  onClose: () => void
  onConfirm: () => void
}

/** Final check before payment: every detail, plus the honest wrong-UID warning. */
export default function TopUpConfirm({
  open,
  game,
  uid,
  server,
  pack,
  contact,
  total,
  paymentMethod,
  onClose,
  onConfirm,
}: TopUpConfirmProps) {
  return (
    <ConfirmDialog
      open={open}
      title="ยืนยันคำสั่งซื้อ"
      description="ตรวจสอบรายละเอียดก่อนชำระเงิน"
      warning="UID ผิดจะเติมเข้าบัญชีอื่น และคืนเงินไม่ได้"
      onClose={onClose}
      onConfirm={onConfirm}
    >
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[13px]">
        <dt className="text-mute">เกม</dt>
        <dd className="text-ink">{game?.name ?? '—'}</dd>
        <dt className="text-mute">{game ? idLabel(game) : 'UID'}</dt>
        <dd className="font-display break-all text-ink tabular-nums">
          {uid}
          {game?.needsServer && server ? ` · ${server}` : ''}
        </dd>
        <dt className="text-mute">แพ็กเกจ</dt>
        <dd className="text-ink">
          {pack && game ? `${formatNumber(pack.amount)} ${game.currency}` : '—'}
        </dd>
        <dt className="text-mute">ติดต่อ</dt>
        <dd className="break-all text-ink">{contact}</dd>
        <dt className="text-mute">ชำระผ่าน</dt>
        <dd className="text-ink">{paymentMethodLabel(paymentMethod)}</dd>
        <dt className="text-mute">รวม</dt>
        <dd className="font-display font-semibold text-accent tabular-nums">
          {total === null ? '—' : formatTHB(total)}
        </dd>
      </dl>

      <p className="mt-3 rounded-control border border-line bg-surface-2 p-3 text-[13px] leading-relaxed text-mute">
        ข้อมูลจำลอง ไม่มีการตัดเงินจริง
      </p>
    </ConfirmDialog>
  )
}
