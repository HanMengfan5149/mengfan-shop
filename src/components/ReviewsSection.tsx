import type { Review, ReviewSummary } from '../data/home'
import { formatNumber } from '../lib/format'
import Badge from './Badge'
import SectionHeader from './SectionHeader'

type ReviewsSectionProps = {
  summary: ReviewSummary
  reviews: readonly Review[]
}

/** Review score with three verified mock reviews. */
export default function ReviewsSection({ summary, reviews }: ReviewsSectionProps) {
  if (reviews.length === 0) return null

  return (
    <section className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <SectionHeader
          title="รีวิวจากผู้ซื้อ"
          description="คะแนนและรีวิวด้านล่างเป็นข้อมูลตัวอย่างสำหรับการพัฒนา"
          badge={<Badge>ข้อมูลตัวอย่าง</Badge>}
        />

        <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-2">
          <p className="font-display text-4xl leading-none font-semibold text-ink tabular-nums">
            {summary.score.toFixed(1)}
            <span className="text-base font-medium text-mute"> / 5</span>
          </p>
          <p className="text-[13px] text-mute">
            {summary.label} · {formatNumber(summary.count)} รีวิว
          </p>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="flex h-full flex-col rounded-card border border-line bg-surface p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-medium text-ink">{review.author}</h3>
                  <p className="text-[13px] text-mute">{review.game}</p>
                </div>
                <Badge tone="success">ซื้อจริง</Badge>
              </div>

              <p className="mt-3 flex items-center gap-1.5 text-[13px] text-mute">
                <StarIcon />
                <span className="tabular-nums">{review.rating.toFixed(1)}</span>
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-mute">{review.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function StarIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
      className="size-3.5 shrink-0 text-highlight"
    >
      <path d="m8 2 1.8 3.7 4 .6-2.9 2.8.7 4L8 11.2 4.4 13l.7-4L2.2 6.3l4-.6Z" />
    </svg>
  )
}
