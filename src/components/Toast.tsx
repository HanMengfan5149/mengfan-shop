import { useEffect, type ReactNode } from 'react'

type ToastTone = 'default' | 'success' | 'danger'

const TONES: Record<ToastTone, string> = {
  default: 'border-line',
  success: 'border-success/60',
  danger: 'border-danger/60',
}

const ICON_COLORS: Record<ToastTone, string> = {
  default: 'text-mute',
  success: 'text-success',
  danger: 'text-danger',
}

type ToastProps = {
  open: boolean
  message: string
  tone?: ToastTone
  action?: ReactNode
  /** Auto-dismiss delay in ms. `0` keeps it until closed. */
  duration?: number
  onClose: () => void
}

/**
 * Quiet status toast (add-to-cart). Announced politely; auto-dismiss can be
 * cancelled by closing it. Sits above the mobile sticky bar.
 */
export default function Toast({
  open,
  message,
  tone = 'default',
  action,
  duration = 4000,
  onClose,
}: ToastProps) {
  useEffect(() => {
    if (!open || duration <= 0) return
    const timer = window.setTimeout(onClose, duration)
    return () => window.clearTimeout(timer)
  }, [open, duration, onClose])

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-4 bottom-24 z-60 flex justify-center sm:inset-x-auto sm:end-6 sm:justify-end md:bottom-6"
    >
      {open && (
        <div
          role="status"
          className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-card border bg-surface-2 p-3 text-[13px] leading-relaxed text-ink ${TONES[tone]}`}
        >
          <ToastIcon tone={tone} />
          <p className="flex-1">{message}</p>
          {action && <span className="flex min-h-11 items-center">{action}</span>}
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดการแจ้งเตือน"
            className="-m-2 grid size-11 shrink-0 place-items-center rounded-control text-mute transition-colors duration-150 hover:text-ink"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              className="size-4"
            >
              <path d="m4 4 8 8M12 4l-8 8" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}

function ToastIcon({ tone }: { tone: ToastTone }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`mt-0.5 size-4 shrink-0 ${ICON_COLORS[tone]}`}
    >
      <circle cx="8" cy="8" r="6.2" opacity="0.45" />
      {tone === 'success' && <path d="m5 8.2 2.2 2.2L11 6" />}
      {tone === 'danger' && <path d="M8 4.6v4.2M8 11.2v.1" />}
      {tone === 'default' && <path d="M8 7.2v4.2M8 4.6v.1" />}
    </svg>
  )
}
