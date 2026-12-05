import ArtSlot from './ArtSlot'
import TopUpFlow from './TopUpFlow'

const TRUST_FACTS = ['ไม่ขอรหัสผ่านเกม', 'ตรวจ UID ก่อนชำระเงิน', 'ราคาแสดงก่อนกดยืนยัน']

/** Hero: headline and compact top-up flow on the left, art slot on the right. */
export default function HomeHero() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-12 sm:pb-14">
      <div className="grid gap-8 md:grid-cols-12 md:gap-6 lg:gap-10">
        <div className="md:col-span-7 md:row-start-1">
          <p className="text-[13px] font-medium tracking-[0.14em] text-accent">
            เติมเกม · ไอดี · บัตรของขวัญ
          </p>
          <h1 className="mt-3 font-display text-3xl leading-tight font-medium tracking-tight text-ink sm:text-4xl">
            เติมเกมด้วย UID ซื้อไอดีพร้อมเล่น
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-mute sm:text-base">
            ราคาแสดงก่อนชำระ ไม่ต้องใช้รหัสผ่านเกม และตรวจ UID ให้ก่อนทุกครั้ง
          </p>
        </div>

        <div className="md:col-span-7 md:row-start-2">
          <TopUpFlow />
        </div>

        <div className="md:col-span-5 md:col-start-8 md:row-span-3 md:row-start-1">
          <div className="md:hidden">
            <ArtSlot
              ratio="4/3"
              label="ภาพมาสคอต 4:3"
              src="/mascot/mascot.png"
              alt="มาสคอต Mengfan"
              fit="contain"
            />
          </div>
          <div className="hidden md:block md:h-full">
            <ArtSlot
              label="ภาพมาสคอต"
              src="/mascot/mascot.png"
              alt="มาสคอต Mengfan"
              fit="contain"
              stretch
              className="h-full"
            />
          </div>
        </div>

        <div className="md:col-span-7 md:row-start-3">
          <ul className="space-y-2 text-[13px] leading-relaxed text-mute">
            {TRUST_FACTS.map((fact) => (
              <li key={fact} className="flex items-start gap-2">
                <CheckIcon />
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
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
      className="mt-1 size-3.5 shrink-0 text-accent"
    >
      <path d="m3 8.5 3.2 3.2L13 4.5" />
    </svg>
  )
}
