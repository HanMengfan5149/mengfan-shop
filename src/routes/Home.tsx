import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'

export default function Home() {
  return (
    <PageShell
      eyebrow="Mengfan"
      title="เติมเกมไว ซื้อไอดีชัวร์ ในที่เดียว"
      description="หน้าแรกกำลังจะมาใน Task 4 — ตอนนี้ใช้ตรวจสอบ layouts, เมนู และโทเคนสีโหมดมืด"
    >
      <div className="flex flex-wrap gap-3">
        <Link
          to="/topup"
          className="inline-flex items-center gap-2 rounded-control bg-primary px-5 py-3 text-sm font-semibold text-on-primary transition-transform hover:-translate-y-0.5 hover:bg-primary-hover"
        >
          เติมเลย
        </Link>
        <Link
          to="/ids"
          className="inline-flex items-center gap-2 rounded-control border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-primary"
        >
          ดูไอดีที่ขาย
        </Link>
      </div>
    </PageShell>
  )
}
