import { useRef, useState, type RefObject } from 'react'
import { createOrderId, saveOrder } from '../lib/orders'
import { paymentMethodLabel } from '../lib/payments'
import type { Game, Order, PaymentMethod } from '../types'
import { formatNumber } from './format'
import { idLabel, validateContact, validateUid } from './validate'

/**
 * State and validation for the one-page top-up flow.
 * The submit button is never disabled: it validates in flow order and
 * focuses the first missing or invalid field.
 */
export function useTopUpFlow(
  initialGame?: Game,
  paymentRef?: RefObject<HTMLDivElement | null>,
) {
  const [game, setGame] = useState<Game | null>(initialGame ?? null)
  const [pickerOpen, setPickerOpen] = useState(initialGame === undefined)
  const [uid, setUid] = useState('')
  const [server, setServer] = useState('')
  const [packIndex, setPackIndex] = useState<number | null>(null)
  const [contact, setContact] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null)
  const [attempted, setAttempted] = useState(false)
  const [uidTouched, setUidTouched] = useState(false)
  const [serverTouched, setServerTouched] = useState(false)
  const [contactTouched, setContactTouched] = useState(false)
  const [gameError, setGameError] = useState<string | null>(null)
  const [packError, setPackError] = useState<string | null>(null)
  const [paymentError, setPaymentError] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [order, setOrder] = useState<Order | null>(null)
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'danger' } | null>(null)

  const searchInputRef = useRef<HTMLInputElement>(null)
  const uidInputRef = useRef<HTMLInputElement>(null)
  const serverRef = useRef<HTMLSelectElement>(null)
  const contactInputRef = useRef<HTMLInputElement>(null)
  const packRef = useRef<HTMLDivElement>(null)

  const uidResult = game ? validateUid(uid, game) : null
  const contactResult = validateContact(contact)
  const uidError =
    game && (uidTouched || attempted) && uidResult && !uidResult.ok ? uidResult.message : null
  const uidValid = Boolean(uidResult?.ok)
  const uidValue = uidResult?.ok ? uidResult.value : uid
  const contactValue = contactResult.ok ? contactResult.value : contact
  const serverError =
    game?.needsServer && (serverTouched || attempted) && !server ? 'เลือกเซิร์ฟเวอร์ก่อน' : null
  const contactError =
    (contactTouched || attempted) && !contactResult.ok ? contactResult.message : null
  const contactValid = contact.trim() !== '' && contactResult.ok
  const pack = game && packIndex !== null ? (game.packs[packIndex] ?? null) : null
  const total = pack ? pack.price : null

  const summaryRows = [
    { label: 'เกม', value: game?.name ?? '—' },
    {
      label: game ? idLabel(game) : 'UID',
      value: uidResult?.ok
        ? uidValue + (game?.needsServer && server ? ` · ${server}` : '')
        : '—',
    },
    {
      label: 'แพ็กเกจ',
      value: game && pack ? `${formatNumber(pack.amount)} ${game.currency}` : '—',
    },
    { label: 'ติดต่อ', value: contactResult.ok ? contactValue : '—' },
    { label: 'ชำระผ่าน', value: paymentMethodLabel(paymentMethod) },
  ]

  function pickGame(next: Game) {
    setGame(next)
    setPickerOpen(false)
    setUid('')
    setServer('')
    setPackIndex(null)
    setUidTouched(false)
    setServerTouched(false)
    setAttempted(false)
    setGameError(null)
    setPackError(null)
    // The picker (and the focused game button) unmounts; hand focus to the next step.
    requestAnimationFrame(() => uidInputRef.current?.focus())
  }

  function pickPack(index: number) {
    setPackIndex(index)
    setPackError(null)
  }

  function pickPayment(method: PaymentMethod) {
    setPaymentMethod(method)
    setPaymentError(null)
  }

  function focusField(element: HTMLElement | null | undefined) {
    if (!element) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    element.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' })
    element.focus({ preventScroll: true })
  }

  function checkDetails() {
    setAttempted(true)

    if (!game) {
      setGameError('เลือกเกมก่อน')
      setPickerOpen(true)
      requestAnimationFrame(() => focusField(searchInputRef.current))
      return
    }
    if (!uidResult?.ok) {
      focusField(uidInputRef.current)
      return
    }
    if (game.needsServer && !server) {
      focusField(serverRef.current)
      return
    }
    if (!pack) {
      setPackError('เลือกแพ็กเกจก่อน')
      focusField(packRef.current?.querySelector<HTMLButtonElement>('button'))
      return
    }
    if (!contactResult.ok) {
      focusField(contactInputRef.current)
      return
    }
    if (!paymentMethod) {
      setPaymentError('เลือกช่องทางชำระเงินก่อน')
      focusField(paymentRef?.current?.querySelector<HTMLInputElement>('input'))
      return
    }
    setDialogOpen(true)
  }

  function confirmOrder() {
    if (!game || !pack || !paymentMethod) return

    const nextOrder: Order = {
      id: createOrderId(),
      type: 'topup',
      createdAt: new Date().toISOString(),
      paymentMethod,
      total: pack.price,
      contact: contactValue,
      items: [
        {
          label: `${game.name} · ${formatNumber(pack.amount)} ${game.currency}`,
          detail: `${idLabel(game)} ${uidValue}${game.needsServer && server ? ` · ${server}` : ''}`,
          quantity: 1,
          unitPrice: pack.price,
        },
      ],
    }

    saveOrder(nextOrder)
    setOrder(nextOrder)
    setDialogOpen(false)
  }

  async function copyOrderNumber() {
    if (!order) return
    try {
      if (!navigator.clipboard) throw new Error('clipboard-unavailable')
      await navigator.clipboard.writeText(order.id)
      setToast({ message: 'คัดลอกเลขคำสั่งซื้อแล้ว', tone: 'success' })
    } catch {
      // Clipboard can be blocked: keep the number in the message for manual copy.
      setToast({ message: `คัดลอกไม่สำเร็จ เลขคำสั่งซื้อ ${order.id}`, tone: 'danger' })
    }
  }

  function restart() {
    setOrder(null)
    setGame(initialGame ?? null)
    setPickerOpen(true)
    setUid('')
    setServer('')
    setPackIndex(null)
    setContact('')
    setPaymentMethod(null)
    setAttempted(false)
    setUidTouched(false)
    setServerTouched(false)
    setContactTouched(false)
    setGameError(null)
    setPackError(null)
    setPaymentError(null)
    setDialogOpen(false)
    setToast(null)
    // Fresh order starts at step 1; the success screen unmounted the search field.
    requestAnimationFrame(() => focusField(searchInputRef.current))
  }

  return {
    game,
    pickerOpen,
    setPickerOpen,
    pickGame,
    uid,
    setUid,
    uidValue,
    contactValue,
    server,
    setServer,
    contact,
    setContact,
    paymentMethod,
    pickPayment,
    paymentError,
    pack,
    selectedPackIndex: packIndex,
    pickPack,
    total,
    summaryRows,
    uidError,
    uidValid,
    serverError,
    contactError,
    contactValid,
    gameError,
    packError,
    checkDetails,
    dialogOpen,
    closeDialog: () => setDialogOpen(false),
    confirmOrder,
    order,
    toast,
    closeToast: () => setToast(null),
    copyOrderNumber,
    restart,
    uidInputRef,
    serverRef,
    contactInputRef,
    packRef,
    searchInputRef,
    onUidBlur: () => setUidTouched(true),
    onServerBlur: () => setServerTouched(true),
    onContactBlur: () => setContactTouched(true),
  }
}
