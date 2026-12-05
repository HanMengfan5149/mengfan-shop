import { useId, type RefObject } from 'react'
import type { Game } from '../types'

type ServerFieldProps = {
  game: Game
  value: string
  onChange: (value: string) => void
  onBlur: () => void
  error: string | null
  selectRef: RefObject<HTMLSelectElement | null>
}

/** Server picker, shown only for games that need one. */
export default function ServerField({
  game,
  value,
  onChange,
  onBlur,
  error,
  selectRef,
}: ServerFieldProps) {
  const selectId = useId()
  const hintId = useId()
  const valid = value !== ''
  const border = error ? 'border-danger' : valid ? 'border-success' : 'border-line'
  const focusBorder = error
    ? 'focus:border-danger'
    : valid
      ? 'focus:border-success'
      : 'focus:border-mute/60'

  return (
    <div className="mt-4">
      <label htmlFor={selectId} className="text-[13px] font-medium text-ink">
        เซิร์ฟเวอร์
      </label>
      <select
        id={selectId}
        ref={selectRef}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? hintId : undefined}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        className={`mt-2 min-h-11 w-full rounded-control border bg-surface px-3 text-sm text-ink ${border} ${focusBorder}`}
      >
        <option value="">เลือกเซิร์ฟเวอร์</option>
        {game.servers?.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      {error && (
        <p id={hintId} aria-live="polite" className="mt-2 text-[13px] text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
