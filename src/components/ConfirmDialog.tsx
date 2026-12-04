import { useEffect, useId, useRef, type ReactNode } from 'react'

type ConfirmDialogProps = {
  open: boolean
  title: string
  description?: string
  /** Plain-language risk text, shown in a danger-bordered box. */
  warning?: string
  confirmLabel?: string
  cancelLabel?: string
  onConfirm: () => void
  onClose: () => void
  /** Order details (game, UID, package, total, contact). */
  children?: ReactNode
}

/**
 * Accessible modal built on the native <dialog>: focus is trapped and
 * restored by the browser, Esc cancels, backdrop click closes.
 * Focus starts on the safe "แก้ไข" action, never on confirm.
 */
export default function ConfirmDialog({
  open,
  title,
  description,
  warning,
  confirmLabel = 'ตรวจแล้ว ถูกต้อง',
  cancelLabel = 'แก้ไข',
  onConfirm,
  onClose,
  children,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const cancelRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
      cancelRef.current?.focus()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Tab') return
      const dialog = dialogRef.current
      if (!dialog) return

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (!first) {
        event.preventDefault()
        dialog.focus()
        return
      }

      const active = document.activeElement
      if (!dialog.contains(active)) {
        event.preventDefault()
        first.focus()
        return
      }
      if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown, true)
    return () => {
      document.removeEventListener('keydown', handleKeyDown, true)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="m-auto w-[min(32rem,calc(100%-2rem))] rounded-card border border-line bg-surface p-0 text-ink backdrop:bg-bg/80"
    >
      <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto p-5 sm:p-6">
        <h2 id={titleId} className="font-display text-lg leading-snug font-medium">
          {title}
        </h2>
        {description && (
          <p id={descriptionId} className="mt-1 text-[13px] leading-relaxed text-mute">
            {description}
          </p>
        )}

        {children && <div className="mt-4">{children}</div>}

        {warning && (
          <p className="mt-4 rounded-control border border-danger/50 bg-surface-2 p-3 text-[13px] leading-relaxed text-danger">
            <strong className="font-semibold">คำเตือน: </strong>
            {warning}
          </p>
        )}

        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <button
            ref={cancelRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center justify-center rounded-control border border-line bg-surface-2 px-4 text-sm font-medium text-ink transition-colors duration-150 hover:border-mute/50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex min-h-11 items-center justify-center rounded-control bg-accent px-4 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover active:scale-[0.97]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  )
}
