import type { HomeSupport } from '../data/home'
import ArtSlot from './ArtSlot'
import SectionHeader from './SectionHeader'

type SupportBannerProps = {
  support: HomeSupport | null
}

/** Contact/support band. No outbound links until real channels exist. */
export default function SupportBanner({ support }: SupportBannerProps) {
  if (!support) return null

  return (
    <section className="border-t border-line bg-surface/40">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <SectionHeader title={support.title} description={support.body} />

        <div className="mt-6 grid gap-4 lg:grid-cols-12 lg:items-center">
          <div className="space-y-1 text-[13px] leading-relaxed text-mute lg:col-span-4">
            <p>{support.hours}</p>
            <p>{support.contactNote}</p>
          </div>
          <div className="lg:col-span-8">
            <ArtSlot ratio="5/1" label={support.artLabel} />
          </div>
        </div>
      </div>
    </section>
  )
}
