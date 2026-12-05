import { useId, type RefObject } from 'react'
import StepHeader from './StepHeader'

type ContactFieldProps = {
  value: string
  onChange: (value: string) => void
  onBlur: () => void
  error: string | null
  valid: boolean
  inputRef: RefObject<HTMLInputElement | null>
}

/** Step 4: one receipt contact, either a LINE ID or an email. */
export default function ContactField({
  value,
  onChange,
  onBlur,
  error,
  valid,
  inputRef,
}: ContactFieldProps) {
  const inputId = useId()
  const hintId = useId()
  const focusBorder = error
    ? 'focus:border-danger'
    : valid
      ? 'focus:border-success'
      : 'focus:border-mute/60'

  return (
    <section>
      <StepHeader
        step={4}
        title="ช่องทางรับใบเสร็จ"
        description="ใช้ LINE ID หรืออีเมล อย่างใดอย่างหนึ่ง"
      />

      <div className="mt-3">
        <label htmlFor={inputId} className="text-[13px] font-medium text-ink">
          LINE ID หรืออีเมล
        </label>
        <input
          id={inputId}
          ref={inputRef}
          type="text"
          value={value}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          aria-invalid={error ? true : undefined}
          aria-describedby={hintId}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          placeholder="@lineid หรือ name@email.com"
          className={`mt-2 min-h-11 w-full rounded-control border bg-surface px-3 text-sm text-ink placeholder:text-mute ${
            error ? 'border-danger' : valid ? 'border-success' : 'border-line'
          } ${focusBorder}`}
        />
        <p
          id={hintId}
          aria-live="polite"
          className={`mt-2 text-[13px] leading-relaxed ${
            error ? 'text-danger' : valid ? 'text-success' : 'text-mute'
          }`}
        >
          {error ?? (valid ? 'ช่องทางติดต่อถูกต้อง' : 'ตัวอย่าง @mengfan หรือ name@email.com')}
        </p>
      </div>
    </section>
  )
}
