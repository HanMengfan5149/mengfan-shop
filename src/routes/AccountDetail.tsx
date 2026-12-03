import { Link, useParams } from 'react-router-dom'
import PageShell from '../components/PageShell'

export default function AccountDetail() {
  const { id } = useParams()

  return (
    <PageShell
      eyebrow="ตลาดไอดี"
      title={`รายละเอียดไอดี: ${id ?? 'ไม่พบไอดี'}`}
      description="รูปตัวอย่าง สถิติ ราคา และปุ่มซื้อจะมาใน Task 7"
    >
      <Link to="/ids" className="text-sm font-medium text-primary hover:underline">
        ← กลับไปหน้าไอดีทั้งหมด
      </Link>
    </PageShell>
  )
}
