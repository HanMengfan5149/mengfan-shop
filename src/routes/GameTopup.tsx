import { Link, useParams } from 'react-router-dom'
import PageShell from '../components/PageShell'

export default function GameTopup() {
  const { gameId } = useParams()

  return (
    <PageShell
      eyebrow="เติมเกม"
      title={`เติมเกม: ${gameId ?? 'ไม่พบเกม'}`}
      description="เลือกแพ็กเกจ กรอก UID และเพิ่มลงตะกร้าจะมาใน Task 5"
    >
      <Link to="/topup" className="text-sm font-medium text-primary hover:underline">
        ← กลับไปหน้ารวมเกม
      </Link>
    </PageShell>
  )
}
