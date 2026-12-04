import type { Account } from '../types'
import type { GameId } from './games'

/**
 * Shared checks every listing must pass. Listings add their own game-specific
 * proof on top (rank screenshot, unlinked platform, ...).
 */
export const STANDARD_VERIFIED_CHECKLIST: readonly string[] = [
  'เปลี่ยนอีเมลและรหัสผ่านให้คุณก่อนส่งมอบ',
  'ปลดเบอร์โทรและช่องทางล็อกอินเดิมออกแล้ว',
  'ตรวจประวัติแล้ว ไม่มีประวัติถูกแบนหรือติดธง',
  'ยืนยันตัวตนด้วยอีเมลสำรองของร้าน',
  'ส่งข้อมูลบัญชีผ่านแชตในระบบเท่านั้น',
]

type AccountRow = Omit<Account, 'gameId'> & { gameId: GameId }

export const ACCOUNTS: readonly AccountRow[] = [
  {
    id: 'val-immortal-prime',
    gameId: 'valorant',
    title: 'Valorant Immortal 2 พร้อมสกิน Prime Collection',
    price: 4900,
    rank: 'Immortal 2',
    highlights: ['สกิน Prime ครบเซ็ต', 'แรงก์ยืนยันจากหน้าจอล่าสุด', 'อีเมลเปลี่ยนได้ทันที'],
    stock: 1,
    warrantyDays: 14,
    deliveryMinutes: 30,
    verifiedChecklist: [...STANDARD_VERIFIED_CHECKLIST, 'แรงก์ Immortal 2 ยืนยันจากภาพหน้าจอ'],
  },
  {
    id: 'val-ascendant-starter',
    gameId: 'valorant',
    title: 'Valorant Ascendant 1 สกิน Elderflame Vandal',
    price: 1290,
    rank: 'Ascendant 1',
    highlights: ['มีสกิน Elderflame Vandal', 'พร้อมเล่นแรงก์ทันที', 'เบอร์โทรปลดแล้ว'],
    stock: 3,
    warrantyDays: 7,
    deliveryMinutes: 15,
    verifiedChecklist: [...STANDARD_VERIFIED_CHECKLIST],
  },
  {
    id: 'ff-grandmaster-collection',
    gameId: 'free-fire',
    title: 'Free Fire แกรนด์มาสเตอร์ พร้อมชุดหายาก 12 ชุด',
    price: 2490,
    rank: 'Grandmaster',
    highlights: ['ชุดหายาก 12 ชุด', 'ตัวละครปลดล็อก 28 ตัว', 'ไอดีไม่เคยถูกแบน'],
    stock: 2,
    warrantyDays: 7,
    deliveryMinutes: 15,
    verifiedChecklist: [...STANDARD_VERIFIED_CHECKLIST, 'ตรวจประวัติการแบนจากในเกมแล้ว'],
  },
  {
    id: 'ff-elite-hero',
    gameId: 'free-fire',
    title: 'Free Fire Elite Hero พร้อมเพชรคงเหลือ',
    price: 590,
    rank: 'Elite Hero',
    highlights: ['มีเพชรคงเหลือ 320', 'ชุดอีเวนต์ 5 ชุด', 'ราคาเริ่มต้น'],
    stock: 0,
    warrantyDays: 7,
    deliveryMinutes: 5,
    verifiedChecklist: [...STANDARD_VERIFIED_CHECKLIST],
  },
  {
    id: 'gi-ar55-archon',
    gameId: 'genshin-impact',
    title: 'Genshin Impact AR 55 เนื้อเรื่องจบ พร้อม 5 ดาว 8 ตัว',
    price: 8900,
    rank: 'AR 55',
    highlights: ['ตัวละคร 5 ดาว 8 ตัว', 'เนื้อเรื่องหลักจบแล้ว', 'ผูกอีเมลใหม่ได้ทันที'],
    stock: 1,
    warrantyDays: 30,
    deliveryMinutes: 60,
    verifiedChecklist: [...STANDARD_VERIFIED_CHECKLIST, 'ยืนยันเซิร์ฟเวอร์ Asia จากหน้าโปรไฟล์'],
  },
  {
    id: 'hsr-trailblazer-70',
    gameId: 'honkai-star-rail',
    title: 'Honkai: Star Rail Trailblazer 70 พร้อม 5 ดาว 9 ตัว',
    price: 6900,
    rank: 'TL 70',
    highlights: ['ตัวละคร 5 ดาว 9 ตัว', 'ไอเทมเดินเรื่องไม่หมด', 'ประกัน 30 วัน'],
    stock: 1,
    warrantyDays: 30,
    deliveryMinutes: 60,
    verifiedChecklist: [...STANDARD_VERIFIED_CHECKLIST],
  },
  {
    id: 'pubg-conqueror-glacier',
    gameId: 'pubg-mobile',
    title: 'PUBG Mobile Conqueror ซีซั่นล่าสุด พร้อม M416 Glacier',
    price: 12900,
    rank: 'Conqueror',
    highlights: ['สกิน M416 Glacier', 'แรงก์ Conqueror ซีซั่นล่าสุด', 'ชุด Mythic 4 ชุด'],
    stock: 1,
    warrantyDays: 14,
    deliveryMinutes: 45,
    verifiedChecklist: [...STANDARD_VERIFIED_CHECKLIST, 'ยืนยันแรงก์จากภาพหน้าจอในเกม'],
  },
  {
    id: 'ml-mythic-glory-80',
    gameId: 'mobile-legends',
    title: 'Mobile Legends Mythic Glory 80 ดาว ฮีโร่ครบ 124 ตัว',
    price: 3900,
    rank: 'Mythic Glory',
    highlights: ['ฮีโร่ครบ 124 ตัว', 'สกิน Epic 15 ชุด', 'เซิร์ฟเวอร์ 2001'],
    stock: 2,
    warrantyDays: 14,
    deliveryMinutes: 30,
    verifiedChecklist: [...STANDARD_VERIFIED_CHECKLIST, 'ยืนยัน Server ID 2001 แล้ว'],
  },
  {
    id: 'ml-legend-v',
    gameId: 'mobile-legends',
    title: 'Mobile Legends Legend V พร้อมสกิน Epic 3 ชุด',
    price: 790,
    rank: 'Legend V',
    highlights: ['สกิน Epic 3 ชุด', 'ฮีโร่ 60 ตัว', 'ส่งไวภายใน 15 นาที'],
    stock: 5,
    warrantyDays: 7,
    deliveryMinutes: 15,
    verifiedChecklist: [...STANDARD_VERIFIED_CHECKLIST],
  },
  {
    id: 'rov-grand-champion',
    gameId: 'rov',
    title: 'ROV แกรนด์แชมป์ พร้อมสกิน SSC 6 ตัว',
    price: 3290,
    rank: 'Grand Champion',
    highlights: ['สกิน SSC 6 ตัว', 'ไอดีอายุ 6 ปี', 'ไม่เคยติดแบน'],
    stock: 2,
    warrantyDays: 14,
    deliveryMinutes: 30,
    verifiedChecklist: [...STANDARD_VERIFIED_CHECKLIST],
  },
  {
    id: 'codm-legendary-drh',
    gameId: 'codm',
    title: 'Call of Duty: Mobile Legendary พร้อม Mythic DR-H',
    price: 4900,
    rank: 'Legendary',
    highlights: ['ปืน Mythic DR-H', 'Battle pass ครบซีซั่น', 'แรงก์ Legendary 3 ซีซั่นติด'],
    stock: 0,
    warrantyDays: 7,
    deliveryMinutes: 30,
    verifiedChecklist: [...STANDARD_VERIFIED_CHECKLIST, 'ยืนยันแรงก์จากภาพหน้าจอในเกม'],
  },
  {
    id: 'roblox-premium-2200',
    gameId: 'roblox',
    title: 'Roblox Premium 2200 พร้อม Robux คงเหลือในบัญชี',
    price: 990,
    rank: 'Premium 2200',
    highlights: ['Robux คงเหลือ 640', 'ไอดีอายุ 4 ปี', 'อีเมลเปล่าให้เปลี่ยนเอง'],
    stock: 4,
    warrantyDays: 7,
    deliveryMinutes: 10,
    verifiedChecklist: [...STANDARD_VERIFIED_CHECKLIST],
  },
]

export function getAccount(id: string): AccountRow | undefined {
  return ACCOUNTS.find((account) => account.id === id)
}

export function getAccountsByGame(gameId: GameId): readonly AccountRow[] {
  return ACCOUNTS.filter((account) => account.gameId === gameId)
}
