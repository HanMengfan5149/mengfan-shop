import {
  ACCOUNT_TOS_NOTE,
  COVERED_ITEMS,
  DELIVERY_STEPS,
  NOT_COVERED_ITEMS,
  WARRANTY_SAMPLE_NOTE,
} from '../data/accountDetail'
import Badge from './Badge'

type CheckListProps = {
  items: readonly string[]
}

/** What the shop checked before the listing went live. */
export function VerifiedChecklist({ items }: CheckListProps) {
  return (
    <section className="rounded-card border border-line bg-surface p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="font-display text-base leading-snug font-medium text-ink">ตรวจสอบก่อนส่งมอบ</h2>
        <Badge tone="success">ตรวจแล้ว</Badge>
      </div>

      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-[13px] leading-relaxed text-mute">
            <CheckIcon />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Four-step delivery explanation from payment to password change. */
export function DeliverySteps() {
  return (
    <section className="rounded-card border border-line bg-surface p-4">
      <h2 className="font-display text-base leading-snug font-medium text-ink">ขั้นตอนการส่งมอบ</h2>

      <ol className="mt-3 grid gap-3 sm:grid-cols-2">
        {DELIVERY_STEPS.map((step, index) => (
          <li key={step.id} className="rounded-control border border-line bg-surface-2 p-3">
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="grid size-7 shrink-0 place-items-center rounded-control border border-accent/60 font-display text-[13px] font-semibold text-accent tabular-nums"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="font-display text-sm leading-snug font-medium text-ink">
                  {step.title}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-mute">{step.body}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

type CoverageBoxProps = {
  warrantyDays: number
}

/** Covered / not covered box. This is sample policy copy, not a guarantee. */
export function CoverageBox({ warrantyDays }: CoverageBoxProps) {
  return (
    <section className="overflow-hidden rounded-card border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 p-4">
        <h2 className="font-display text-base leading-snug font-medium text-ink">
          ความคุ้มครองหลังส่งมอบ
        </h2>
        <Badge>ข้อมูลตัวอย่าง</Badge>
      </div>

      <div className="grid gap-3 px-4 sm:grid-cols-2">
        <div className="rounded-control border border-success/40 bg-surface-2 p-3">
          <Badge tone="success">คุ้มครอง {warrantyDays} วัน</Badge>
          <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-mute">
            {COVERED_ITEMS.map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-badge bg-success" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-control border border-danger/40 bg-surface-2 p-3">
          <Badge tone="danger">ไม่คุ้มครอง</Badge>
          <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-mute">
            {NOT_COVERED_ITEMS.map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-badge bg-danger" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 border-t border-line pt-3 text-[13px] leading-relaxed text-ink">
            {ACCOUNT_TOS_NOTE}
          </p>
        </div>
      </div>

      <p className="mt-3 border-t border-line px-4 py-3 text-[13px] leading-relaxed text-mute">
        {WARRANTY_SAMPLE_NOTE}
      </p>
    </section>
  )
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-1 size-3.5 shrink-0 text-success"
    >
      <path d="m3 8.5 3.2 3.2L13 4.5" />
    </svg>
  )
}
