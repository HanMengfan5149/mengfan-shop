import { Link } from 'react-router-dom'
import type { HomeCategory } from '../data/home'
import ArtSlot from './ArtSlot'
import SectionHeader from './SectionHeader'

type CategoryBannersProps = {
  items: readonly HomeCategory[]
}

/** Three wide category tiles, each with reserved 2:1 art and HTML copy. */
export default function CategoryBanners({ items }: CategoryBannersProps) {
  if (items.length === 0) return null

  return (
    <section className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <SectionHeader
          title="เลือกหมวดหมู่"
          description="เติมเกม ซื้อไอดี หรือซื้อบัตรเติมเงิน แยกหมวดให้หาได้เร็ว"
          link={{ to: '/topup', label: 'ดูทั้งหมด', ariaLabel: 'ดูสินค้าทั้งหมด' }}
        />

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {items.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className="flex h-full flex-col rounded-card border border-line bg-surface p-2 transition-colors duration-150 hover:border-mute/50 hover:bg-surface-2"
            >
              <ArtSlot ratio="2/1" label={item.artLabel} />
              <div className="flex flex-1 flex-col px-2 pt-3 pb-2">
                <h3 className="font-display text-base font-medium text-ink">{item.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-mute">{item.body}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
