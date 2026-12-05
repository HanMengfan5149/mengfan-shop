/** Home-page copy and mock content. All numbers are placeholders for now. */

export type HomeCategory = {
  id: string
  title: string
  body: string
  to: string
  artLabel: string
}

export type HomeSupport = {
  title: string
  body: string
  hours: string
  contactNote: string
  artLabel: string
}

export type PopularGame = {
  id: string
  badge?: 'HOT' | 'NEW'
}

export type ProtectionStep = {
  id: string
  title: string
  body: string
}

export type Review = {
  id: string
  author: string
  game: string
  rating: number
  text: string
}

export type ReviewSummary = {
  score: number
  count: number
  label: string
}

export type FaqItem = {
  id: string
  question: string
  answer: string
}

export const CATEGORY_BANNERS: readonly HomeCategory[] = [
  {
    id: 'topup',
    title: 'เติมเกม',
    body: 'เติมด้วย UID ทุกเกมยอดนิยม ราคาเห็นก่อนชำระ',
    to: '/topup',
    artLabel: 'แบนเนอร์หมวดเติมเกม 2:1',
  },
  {
    id: 'ids',
    title: 'ไอดีเกม',
    body: 'บัญชีพร้อมเล่น ตรวจประวัติและเปลี่ยนอีเมลก่อนส่งมอบ',
    to: '/ids',
    artLabel: 'แบนเนอร์หมวดไอดีเกม 2:1',
  },
  {
    id: 'vouchers',
    title: 'บัตรเติมเงิน',
    body: 'บัตรของขวัญและบัตรเติมเงินหลากหลายแบรนด์',
    to: '/vouchers',
    artLabel: 'แบนเนอร์หมวดบัตรเติมเงิน 2:1',
  },
]

export const SUPPORT_BANNER: HomeSupport = {
  title: 'มีคำถามก่อนเติม?',
  body: 'สอบถามเรื่องเกม UID หรือไอดีก่อนชำระเงินได้ ทีมงานตอบทุกวันในเวลาทำการ',
  hours: 'เวลาทำการ: ทุกวัน 09:00–22:00',
  contactNote: 'ช่องทางติดต่อ: ใส่ภายหลัง',
  artLabel: 'แบนเนอร์ช่วยเหลือ 5:1',
}

export const POPULAR_GAMES: readonly PopularGame[] = [
  { id: 'free-fire', badge: 'HOT' },
  { id: 'rov' },
  { id: 'pubg-mobile', badge: 'HOT' },
  { id: 'valorant', badge: 'NEW' },
  { id: 'genshin-impact' },
  { id: 'mobile-legends' },
  { id: 'roblox' },
  { id: 'honkai-star-rail', badge: 'NEW' },
]

export const PROTECTION_STEPS: readonly ProtectionStep[] = [
  {
    id: 'stock',
    title: 'ตรวจสต็อกก่อนรับชำระ',
    body: 'ระบบแสดงจำนวนคงเหลือและราคาก่อนคุณกดยืนยัน',
  },
  {
    id: 'uid',
    title: 'ตรวจ UID และเซิร์ฟเวอร์',
    body: 'หน้าตรวจสอบแสดง UID, เซิร์ฟเวอร์ และแพ็กเกจให้เช็กซ้ำก่อนจ่าย',
  },
  {
    id: 'delivery',
    title: 'ส่งมอบผ่านแชตในระบบ',
    body: 'คุณได้รับเลขคำสั่งซื้อและช่องทางติดต่อเดียวจากร้าน',
  },
  {
    id: 'warranty',
    title: 'ประกันตามที่ระบุบนสินค้า',
    body: 'ไอดีแต่ละรายการระบุจำนวนวันประกันและเวลาส่งมอบไว้ชัดเจน',
  },
]

export const PROTECTION_LIMITS: readonly string[] = [
  'กรอก UID ผิดแล้วเติมเข้าบัญชีอื่น คืนเงินไม่ได้',
  'เปลี่ยนใจหลังส่งมอบสินค้าแล้ว',
  'ซื้อขายหรือติดต่อนอกช่องทางของร้าน',
  'การแบนหรือมาตรการจากผู้พัฒนาเกมหลังส่งมอบ',
  'ปัญหาที่เกิดจากการแชร์บัญชีให้ผู้อื่น',
]

export const REVIEW_SUMMARY: ReviewSummary = {
  score: 4.8,
  count: 1284,
  label: 'จากรีวิวที่ยืนยันการซื้อแล้ว',
}

export const REVIEWS: readonly Review[] = [
  {
    id: 'review-rov',
    author: 'คุณมิ้นท์',
    game: 'ROV',
    rating: 5,
    text: 'เติมเพชรเข้าไว มีเช็ก UID ให้ก่อนจ่าย ตรงตามเวลาที่แจ้ง',
  },
  {
    id: 'review-valorant',
    author: 'คุณบอส',
    game: 'Valorant',
    rating: 5,
    text: 'ไอดีตรงตามประกาศ ได้เปลี่ยนอีเมลก่อนรับมอบ ใช้งานได้ทันที',
  },
  {
    id: 'review-free-fire',
    author: 'คุณนัท',
    game: 'Free Fire',
    rating: 4,
    text: 'โดยรวมดี ส่งช้ากว่าที่แจ้งเล็กน้อย แต่มีอัปเดตตลอด',
  },
]

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'password',
    question: 'ต้องใช้รหัสผ่านเกมไหม?',
    answer: 'ไม่ต้อง เราใช้ UID หรือชื่อผู้ใช้ในการเติม และไม่ขอรหัสผ่านเกมในทุกกรณี',
  },
  {
    id: 'wrong-uid',
    question: 'กรอก UID ผิดจะเกิดอะไรขึ้น?',
    answer:
      'ระบบตรวจรูปแบบ UID ให้ก่อนชำระ แต่ถ้ายืนยันผิด ระบบจะเติมเข้าบัญชีนั้นและคืนเงินไม่ได้',
  },
  {
    id: 'delivery-time',
    question: 'เติมเกมใช้เวลานานแค่ไหน?',
    answer:
      'โดยทั่วไปไม่เกิน 5–30 นาที ขึ้นกับเกมและคิว ส่วนไอดีมีเวลาส่งมอบระบุบนการ์ดสินค้า',
  },
  {
    id: 'account-after-buy',
    question: 'ซื้อไอดีแล้วต้องทำอะไรต่อ?',
    answer:
      'เปลี่ยนอีเมลและรหัสผ่านตามขั้นตอนในแชตภายในเวลาที่ร้านแนะนำ เพื่อให้บัญชีเป็นของคุณคนเดียว',
  },
  {
    id: 'warranty',
    question: 'ประกันไอดีครอบคลุมอะไร?',
    answer:
      'ครอบคลุมปัญหาที่เกิดจากบัญชีก่อนส่งมอบตามที่ระบุบนสินค้า ไม่ครอบคลุมการเปลี่ยนใจ การแบนจากการใช้งานภายหลัง หรือการแชร์บัญชี',
  },
  {
    id: 'contact',
    question: 'ติดต่อร้านได้ทางไหน?',
    answer:
      'ช่องทางติดต่อจะประกาศในแบนเนอร์ช่วยเหลือด้านบน เมื่อเปิดให้บริการจริง',
  },
]
