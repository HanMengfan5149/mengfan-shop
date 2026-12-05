import { useRef } from 'react'
import { MOBILE_BAR_CLEARANCE } from '../lib/layout'
import { useTopUpFlow } from '../lib/useTopUpFlow'
import type { Game } from '../types'
import ContactField from './ContactField'
import GamePicker from './GamePicker'
import PackagePicker from './PackagePicker'
import PaymentMethodPicker from './PaymentMethodPicker'
import StepHeader from './StepHeader'
import Toast from './Toast'
import TopUpConfirm from './TopUpConfirm'
import TopUpSuccess from './TopUpSuccess'
import TopUpSummary from './TopUpSummary'
import UidField from './UidField'

type TopUpFlowProps = {
  /** Preselected game, e.g. from `/topup/:gameId`. */
  initialGame?: Game
  className?: string
  /** Gallery/preview switch; the real pages always show the mobile bar. */
  showMobileBar?: boolean
  /** Reserve space below the flow when it is the last block above the footer. */
  reserveMobileBarSpace?: boolean
}

/** One-page top-up flow from DESIGN.md Part A, steps 1–6. */
export default function TopUpFlow({
  initialGame,
  className = '',
  showMobileBar = true,
  reserveMobileBarSpace = true,
}: TopUpFlowProps) {
  const paymentRef = useRef<HTMLDivElement>(null)
  const flow = useTopUpFlow(initialGame, paymentRef)

  if (flow.order) {
    return (
      <div className={className}>
        <TopUpSuccess order={flow.order} onCopy={flow.copyOrderNumber} onRestart={flow.restart} />
        <Toast
          open={flow.toast !== null}
          message={flow.toast?.message ?? ''}
          tone={flow.toast?.tone}
          onClose={flow.closeToast}
        />
      </div>
    )
  }

  return (
    <div
      className={`space-y-6 ${reserveMobileBarSpace ? MOBILE_BAR_CLEARANCE : ''} ${className}`}
    >
      <GamePicker
        selected={flow.game}
        onSelect={flow.pickGame}
        open={flow.pickerOpen}
        onOpenChange={flow.setPickerOpen}
        searchInputRef={flow.searchInputRef}
        error={flow.gameError}
      />

      {flow.game ? (
        <UidField
          game={flow.game}
          uid={flow.uid}
          onUidChange={flow.setUid}
          server={flow.server}
          onServerChange={flow.setServer}
          uidError={flow.uidError}
          uidValid={flow.uidValid}
          serverError={flow.serverError}
          onUidBlur={flow.onUidBlur}
          onServerBlur={flow.onServerBlur}
          inputRef={flow.uidInputRef}
          serverRef={flow.serverRef}
        />
      ) : (
        <section>
          <StepHeader step={2} title="กรอก UID" />
          <p className="mt-3 text-[13px] text-mute">เลือกเกมก่อนเพื่อกรอก UID</p>
        </section>
      )}

      <PackagePicker
        game={flow.game}
        selectedIndex={flow.selectedPackIndex}
        error={flow.packError}
        onSelect={flow.pickPack}
        gridRef={flow.packRef}
      />

      <ContactField
        value={flow.contact}
        onChange={flow.setContact}
        onBlur={flow.onContactBlur}
        error={flow.contactError}
        valid={flow.contactValid}
        inputRef={flow.contactInputRef}
      />

      <section>
        <StepHeader
          step={5}
          title="ช่องทางชำระเงิน"
          description="เลือกช่องทางจำลองก่อนตรวจสอบคำสั่งซื้อ"
        />
        <div ref={paymentRef} className="mt-3">
          <PaymentMethodPicker
            value={flow.paymentMethod}
            onChange={flow.pickPayment}
            error={flow.paymentError}
          />
        </div>
      </section>

      <TopUpSummary
        rows={flow.summaryRows}
        total={flow.total}
        onCheckout={flow.checkDetails}
        showMobileBar={showMobileBar}
      />

      <TopUpConfirm
        open={flow.dialogOpen}
        game={flow.game}
        uid={flow.uidValue}
        server={flow.server}
        pack={flow.pack}
        contact={flow.contactValue}
        total={flow.total}
        paymentMethod={flow.paymentMethod}
        onClose={flow.closeDialog}
        onConfirm={flow.confirmOrder}
      />
    </div>
  )
}
