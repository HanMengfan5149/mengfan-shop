import type { RefObject } from 'react'
import type { Game } from '../types'
import PackageButton from './PackageButton'
import StepHeader from './StepHeader'

type PackagePickerProps = {
  game: Game | null
  selectedIndex: number | null
  error: string | null
  onSelect: (index: number) => void
  /** Focus lands on the first package when the flow says one is missing. */
  gridRef: RefObject<HTMLDivElement | null>
}

/** Step 3: every package shows its price on the button. */
export default function PackagePicker({
  game,
  selectedIndex,
  error,
  onSelect,
  gridRef,
}: PackagePickerProps) {
  return (
    <section>
      <StepHeader step={3} title="เลือกแพ็กเกจ" description="ราคาแสดงบนทุกปุ่ม" />

      {game ? (
        <>
          <div ref={gridRef} className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {game.packs.map((item, index) => (
              <PackageButton
                key={item.amount}
                amount={item.amount}
                price={item.price}
                currency={game.currency}
                bonus={item.bonus}
                selected={selectedIndex === index}
                onSelect={() => onSelect(index)}
              />
            ))}
          </div>
          {error && (
            <p role="alert" className="mt-2 text-[13px] text-danger">
              {error}
            </p>
          )}
        </>
      ) : (
        <p className="mt-3 text-[13px] text-mute">เลือกเกมก่อนเพื่อดูแพ็กเกจ</p>
      )}
    </section>
  )
}
