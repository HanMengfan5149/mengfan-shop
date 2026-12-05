import { useId, useState, type ClipboardEvent, type RefObject } from 'react'
import { idLabel, normalizeUid } from '../lib/validate'
import type { Game } from '../types'
import LockIcon from './LockIcon'
import ServerField from './ServerField'
import StepHeader from './StepHeader'

type UidFieldProps = {
  game: Game
  uid: string
  onUidChange: (value: string) => void
  server: string
  onServerChange: (value: string) => void
  uidError: string | null
  uidValid: boolean
  serverError: string | null
  onUidBlur: () => void
  onServerBlur: () => void
  inputRef: RefObject<HTMLInputElement | null>
  serverRef: RefObject<HTMLSelectElement | null>
}

function hintFor(game: Game): string {
  if (game.idKind === 'riot-id') return 'รูปแบบ ชื่อ#แท็ก เช่น Player#TH1'
  if (game.idKind === 'username') return 'Username ที่ใช้ล็อกอิน 3–20 ตัว a–z, 0–9 และ _'
  return `ตัวเลข ${game.uidMin}–${game.uidMax} หลัก ไม่ต้องเว้นวรรค`
}

/** Step 2: ID input with per-game help, inline validation and the server picker. */
export default function UidField({
  game,
  uid,
  onUidChange,
  server,
  onServerChange,
  uidError,
  uidValid,
  serverError,
  onUidBlur,
  onServerBlur,
  inputRef,
  serverRef,
}: UidFieldProps) {
  const inputId = useId()
  const hintId = useId()
  const helpId = useId()
  const [helpOpen, setHelpOpen] = useState(false)

  const numeric = game.idKind === 'numeric'
  const inputBorder = uidError ? 'border-danger' : uidValid ? 'border-success' : 'border-line'
  const focusBorder = uidError
    ? 'focus:border-danger'
    : uidValid
      ? 'focus:border-success'
      : 'focus:border-mute/60'
  const describedBy = helpOpen ? `${hintId} ${helpId}` : hintId

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    const element = event.currentTarget
    const start = element.selectionStart ?? element.value.length
    const end = element.selectionEnd ?? element.value.length
    const pasted = event.clipboardData.getData('text')
    const merged = element.value.slice(0, start) + pasted + element.value.slice(end)
    const normalized = normalizeUid(merged, game)
    if (normalized === merged) return
    event.preventDefault()
    onUidChange(normalized)
  }

  function handleBlur() {
    onUidChange(normalizeUid(uid, game))
    onUidBlur()
  }

  return (
    <section>
      <StepHeader
        step={2}
        title={`กรอก ${idLabel(game)}`}
        description="ตรวจสอบให้ตรงกับบัญชีในเกม"
      />

      <div className="mt-3">
        <div className="flex items-center justify-between gap-3">
          <label htmlFor={inputId} className="text-[13px] font-medium text-ink">
            {idLabel(game)}
          </label>
          <button
            type="button"
            aria-expanded={helpOpen}
            aria-controls={helpId}
            aria-label={`วิธีหา ${idLabel(game)}`}
            onClick={() => setHelpOpen((value) => !value)}
            className="grid size-11 shrink-0 place-items-center rounded-control border border-line text-[13px] font-semibold text-mute transition-colors duration-150 hover:border-mute/50 hover:bg-surface-2 hover:text-ink"
          >
            ?
          </button>
        </div>

        <p
          id={helpId}
          hidden={!helpOpen}
          className="mt-2 rounded-control border border-line bg-surface-2 p-3 text-[13px] leading-relaxed text-mute"
        >
          {game.uidHelp}
        </p>

        <input
          id={inputId}
          ref={inputRef}
          type="text"
          value={uid}
          inputMode={numeric ? 'numeric' : 'text'}
          pattern={numeric ? '[0-9]*' : undefined}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          aria-invalid={uidError ? true : undefined}
          aria-describedby={describedBy}
          onChange={(event) => onUidChange(event.target.value)}
          onPaste={handlePaste}
          onBlur={handleBlur}
          placeholder={numeric ? `${game.uidMin}–${game.uidMax} หลัก` : idLabel(game)}
          className={`mt-2 min-h-11 w-full rounded-control border bg-surface px-3 text-sm text-ink tabular-nums placeholder:text-mute ${inputBorder} ${focusBorder}`}
        />

        <p
          id={hintId}
          aria-live="polite"
          className={`mt-2 text-[13px] leading-relaxed ${
            uidError ? 'text-danger' : uidValid ? 'text-success' : 'text-mute'
          }`}
        >
          {uidError ?? (uidValid ? `${idLabel(game)} ถูกต้อง` : hintFor(game))}
        </p>

        <p className="mt-2 flex items-start gap-1.5 text-[13px] leading-relaxed text-mute">
          <LockIcon />
          <span>ใช้เฉพาะ {idLabel(game)} ไม่ต้องใช้รหัสผ่านเกม</span>
        </p>

        {game.needsServer && (
          <ServerField
            game={game}
            value={server}
            onChange={onServerChange}
            onBlur={onServerBlur}
            error={serverError}
            selectRef={serverRef}
          />
        )}
      </div>
    </section>
  )
}
