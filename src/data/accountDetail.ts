import type { FaqItem } from './home'

export type DeliveryStep = {
  id: string
  title: string
  body: string
}

/**
 * Sample policy copy for account listings. The real shop must review and
 * replace this before opening — never present it as a guarantee.
 */
export const DELIVERY_STEPS: readonly DeliveryStep[] = [
  {
    id: 'order',
    title: 'สั่งซื้อและชำระเงิน',
    body: 'กดเพิ่มไอดีลงตะกร้า แล้วชำระเงินผ่านช่องทางจำลองในหน้าตะกร้า',
  },
  {
    id: 'check',
    title: 'ตรวจสต็อกและข้อมูลบัญชี',
    body: 'ทีมงานตรวจจำนวนคงเหลือและข้อมูลบัญชีซ้ำก่อนส่งมอบทุกครั้ง',
  },
  {
    id: 'handover',
    title: 'ส่งข้อมูลผ่านแชตในระบบ',
    body: 'คุณจะได้รับข้อมูลบัญชีทางแชตในระบบเท่านั้น เราไม่ส่งข้อมูลทางช่องทางอื่น',
  },
  {
    id: 'handover-done',
    title: 'เปลี่ยนอีเมลและรหัสผ่าน',
    body: 'ทำตามขั้นตอนที่แนบมาเพื่อให้บัญชีเป็นของคุณคนเดียว แล้วแจ้งปัญหาภายในระยะประกัน',
  },
]

export const COVERED_ITEMS: readonly string[] = [
  'ข้อมูลบัญชีตรงตามประกาศ ทั้งแรงก์ สกิน และไอเทม',
  'บัญชีเข้าสู่ระบบไม่ได้เพราะข้อมูลเดิมก่อนส่งมอบ',
  'บัญชีถูกล็อกหรือเรียกคืนจากช่องทางเดิมภายในระยะประกัน',
]

export const NOT_COVERED_ITEMS: readonly string[] = [
  'เปลี่ยนใจหลังได้รับไอดีแล้ว',
  'ซื้อขาย แลกเปลี่ยน หรือโอนไอดีนอกช่องทางของร้าน',
  'การแบนหรือมาตรการลงโทษจากผู้พัฒนาเกม',
  'ปัญหาที่เกิดจากการแชร์บัญชีให้ผู้อื่น',
]

export const WARRANTY_SAMPLE_NOTE = 'เงื่อนไขจริงกำหนดโดยร้านก่อนเปิดขาย'
export const ACCOUNT_TOS_NOTE = 'การขายไอดีอาจขัดกับข้อกำหนดการใช้งานของบางเกม'

export const ACCOUNT_FAQ: readonly FaqItem[] = [
  {
    id: 'account-change',
    question: 'ซื้อไอดีแล้วต้องเปลี่ยนอะไรบ้าง?',
    answer:
      'เปลี่ยนอีเมลและรหัสผ่านตามขั้นตอนที่ทีมงานส่งให้ทันทีหลังรับข้อมูล เพื่อให้บัญชีเป็นของคุณคนเดียว',
  },
  {
    id: 'account-delivery',
    question: 'ทำไมต้องรอส่งมอบ?',
    answer:
      'ทีมงานตรวจสต็อกและข้อมูลบัญชีซ้ำก่อนส่ง โดยทั่วไปใช้เวลาตามที่ระบุไว้บนไอดี',
  },
  {
    id: 'account-mismatch',
    question: 'ถ้าข้อมูลไม่ตรงกับประกาศทำอย่างไร?',
    answer:
      'แจ้งผ่านช่องทางในระบบภายในระยะประกันพร้อมภาพหน้าจอ ทีมงานจะตรวจสอบให้ตามเงื่อนไขของร้าน',
  },
  {
    id: 'account-warranty',
    question: 'ประกันครอบคลุมถึงเมื่อไร?',
    answer:
      'ครอบคลุมปัญหาบัญชีที่เกิดก่อนส่งมอบตามเงื่อนไขตัวอย่างในกล่องคุ้มครอง ไม่ครอบคลุมการเปลี่ยนใจ การแบนภายหลัง หรือการแชร์บัญชี',
  },
]

/** Mock trust numbers. Always render them next to a "ข้อมูลตัวอย่าง" badge. */
export const ACCOUNT_TRUST = {
  completedOrders: 1530,
  rating: 4.8,
  reviewCount: 1284,
} as const
