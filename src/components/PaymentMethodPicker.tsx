import { useId } from 'react'
import { PAYMENT_METHODS } from '../lib/payments'
import type { PaymentMethod } from '../types'

type PaymentMethodPickerProps = {
  value: PaymentMethod | null
  onChange: (method: PaymentMethod) => void
  error?: string | null
  className?: string
}

/**
 * Shared mock payment choice for cart checkout and TopUpFlow.
 * Deliberately shows no QR, bank account number or payment destination.
 */
export default function PaymentMethodPicker({
  value,
  onChange,
  error,
  className = '',
}: PaymentMethodPickerProps) {
  const groupName = useId()
  const hintId = useId()

  return (
    <fieldset className={`min-w-0 ${className}`} aria-describedby={hintId}>
      <legend className="text-[13px] font-medium text-ink">ช่องทางชำระเงิน</legend>

      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {PAYMENT_METHODS.map((method) => {
          const selected = value === method.id

          return (
            <label
              key={method.id}
              className={`flex min-h-11 cursor-pointer items-start gap-2.5 rounded-control border-2 px-3 py-2.5 transition-colors duration-150 ${
                selected
                  ? 'border-accent bg-surface-2'
                  : 'border-line bg-surface hover:border-mute/60 hover:bg-surface-2'
              }`}
            >
              <input
                type="radio"
                name={groupName}
                value={method.id}
                checked={selected}
                onChange={() => onChange(method.id)}
                className="mt-1 size-4 shrink-0 accent-accent"
              />
              <span className="min-w-0">
                <span className="block text-[13px] font-medium text-ink">{method.label}</span>
                <span className="mt-0.5 block text-[13px] leading-relaxed text-mute">
                  {method.note}
                </span>
              </span>
            </label>
          )
        })}
      </div>

      <p
        id={hintId}
        role={error ? 'alert' : undefined}
        aria-live="polite"
        className={`mt-2 text-[13px] leading-relaxed ${error ? 'text-danger' : 'text-mute'}`}
      >
        {error ?? 'ข้อมูลจำลอง ไม่มีการตัดเงินจริง'}
      </p>
    </fieldset>
  )
}
