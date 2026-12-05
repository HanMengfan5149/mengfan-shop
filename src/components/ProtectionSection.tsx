import type { ProtectionStep } from '../data/home'
import Badge from './Badge'
import SectionHeader from './SectionHeader'

type ProtectionSectionProps = {
  steps: readonly ProtectionStep[]
  limits: readonly string[]
}

/** Four-order protection explainer with the limits written plainly. */
export default function ProtectionSection({ steps, limits }: ProtectionSectionProps) {
  if (steps.length === 0 && limits.length === 0) return null

  return (
    <section className="border-t border-line bg-surface/40">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <SectionHeader
          title="เราปกป้องคำสั่งซื้ออย่างไร"
          description="ทุกขั้นตอนตรวจได้ก่อนจ่าย และเราบอกขอบเขตความคุ้มครองให้ชัดเจน"
        />

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <ol className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {steps.map((step, index) => (
              <li key={step.id} className="rounded-card border border-line bg-surface p-4">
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

          {limits.length > 0 && (
            <div className="rounded-card border border-danger/40 bg-surface p-4 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-sm leading-snug font-medium text-ink">
                  ข้อจำกัดที่ต้องรู้
                </h3>
                <Badge tone="danger">ไม่ครอบคลุม</Badge>
              </div>
              <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-mute">
                {limits.map((limit) => (
                  <li key={limit} className="flex gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-badge bg-danger"
                    />
                    <span>{limit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
