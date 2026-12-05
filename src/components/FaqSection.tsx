import type { FaqItem } from '../data/home'
import SectionHeader from './SectionHeader'

type FaqSectionProps = {
  items: readonly FaqItem[]
}

/** Native details/summary accordion, keyboard accessible without extra JS. */
export default function FaqSection({ items }: FaqSectionProps) {
  if (items.length === 0) return null

  return (
    <section id="faq" className="border-t border-line bg-surface/40">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <SectionHeader
          title="คำถามที่พบบ่อย"
          description="เรื่อง UID เวลาส่งมอบ ประกันไอดี และช่องทางติดต่อ"
        />

        <div className="mt-6 divide-y divide-line rounded-card border border-line bg-surface">
          {items.map((item) => (
            <details key={item.id} className="group">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-sm font-medium text-ink [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span aria-hidden="true" className="relative size-4 shrink-0 text-mute">
                  <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
                  <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current group-open:hidden" />
                </span>
              </summary>
              <p className="px-4 pb-4 text-[13px] leading-relaxed text-mute">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
