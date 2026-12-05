import type { Game } from '../types'

/**
 * Mock catalogue — 12 games, 6 packs each (grid-friendly count, see DESIGN.md).
 * Prices are whole baht. `uidHelp` is required by the `Game` type, so a game
 * can never ship without help text.
 */
const GAME_DATA = [
  {
    id: 'rov',
    name: 'ROV',
    aliases: ['โรฟ', 'rov', 'ro'],
    currency: 'เพชร',
    category: 'MOBA',
    idKind: 'numeric',
    needsServer: false,
    uidMin: 8,
    uidMax: 10,
    uidHelp:
      'เปิดเกม ROV แล้วแตะรูปโปรไฟล์มุมซ้ายบน เลข UID จะอยู่ใต้ชื่อผู้เล่น',
    packs: [
      { amount: 60, price: 35 },
      { amount: 170, price: 89 },
      { amount: 350, price: 175, bonus: 20 },
      { amount: 700, price: 339 },
      { amount: 1400, price: 665, bonus: 70 },
      { amount: 2800, price: 1290 },
    ],
  },
  {
    id: 'free-fire',
    name: 'Free Fire',
    aliases: ['ฟรีไฟร์', 'ฟรีไฟ', 'ff'],
    currency: 'เพชร',
    category: 'Battle Royale',
    idKind: 'numeric',
    needsServer: false,
    uidMin: 8,
    uidMax: 12,
    uidHelp:
      'เปิดเกม Free Fire แล้วแตะไอคอนโปรไฟล์มุมซ้ายบน เลข UID จะอยู่ใต้ชื่อ',
    packs: [
      { amount: 100, price: 35 },
      { amount: 310, price: 99, bonus: 10 },
      { amount: 520, price: 159 },
      { amount: 1060, price: 299, bonus: 40 },
      { amount: 2180, price: 599 },
      { amount: 5600, price: 1490 },
    ],
  },
  {
    id: 'pubg-mobile',
    name: 'PUBG Mobile',
    aliases: ['พับจี', 'พับจีโมบาย', 'pubg'],
    currency: 'UC',
    category: 'Battle Royale',
    idKind: 'numeric',
    needsServer: false,
    uidMin: 9,
    uidMax: 11,
    uidHelp:
      'เปิดเกม PUBG Mobile แล้วไปที่แท็บโปรไฟล์ เลข UID จะอยู่ใต้ชื่อตัวละคร',
    packs: [
      { amount: 60, price: 35 },
      { amount: 325, price: 179 },
      { amount: 660, price: 349, bonus: 30 },
      { amount: 1800, price: 899 },
      { amount: 3850, price: 1850 },
      { amount: 8100, price: 3790, bonus: 400 },
    ],
  },
  {
    id: 'valorant',
    name: 'Valorant',
    aliases: ['วาโลแรนท์', 'valo'],
    currency: 'VP',
    category: 'FPS',
    idKind: 'riot-id',
    needsServer: true,
    servers: ['SEA', 'Asia Pacific', 'Europe', 'North America'],
    uidMin: 0,
    uidMax: 0,
    uidHelp:
      'เปิดเกม Valorant แล้วดู Riot ID มุมขวาบน จะอยู่ในรูปแบบ ชื่อ#แท็ก ใส่ให้ครบทั้งสองส่วน',
    packs: [
      { amount: 125, price: 45 },
      { amount: 420, price: 149 },
      { amount: 700, price: 245 },
      { amount: 1375, price: 479, bonus: 55 },
      { amount: 2400, price: 829 },
      { amount: 4000, price: 1379, bonus: 160 },
    ],
  },
  {
    id: 'genshin-impact',
    name: 'Genshin Impact',
    aliases: ['เกนชิน', 'เกนชินอิมแพกต์', 'genshin'],
    currency: 'Genesis Crystal',
    category: 'RPG',
    idKind: 'numeric',
    needsServer: true,
    servers: ['Asia', 'America', 'Europe', 'TW/HK/MO'],
    uidMin: 9,
    uidMax: 10,
    uidHelp:
      'เปิดเกม Genshin Impact แล้วแตะรูปโปรไฟล์มุมซ้ายบน เลข UID 9–10 หลักจะอยู่ใต้ชื่อ Traveler และเลขตัวแรกบอกเซิร์ฟเวอร์',
    packs: [
      { amount: 60, price: 35 },
      { amount: 330, price: 179 },
      { amount: 1090, price: 579, bonus: 60 },
      { amount: 2240, price: 1150 },
      { amount: 3880, price: 1950, bonus: 200 },
      { amount: 8080, price: 3990 },
    ],
  },
  {
    id: 'honkai-star-rail',
    name: 'Honkai: Star Rail',
    aliases: ['ฮอนไก', 'สตาร์เรล', 'honkai', 'hsr'],
    currency: 'Oneiric Shard',
    category: 'RPG',
    idKind: 'numeric',
    needsServer: true,
    servers: ['Asia', 'America', 'Europe', 'TW/HK/MO'],
    uidMin: 9,
    uidMax: 10,
    uidHelp:
      'เปิดเกม Honkai: Star Rail แล้วแตะไอคอนโทรศัพท์มุมซ้ายบน เลข UID จะอยู่ใต้ชื่อ Trailblazer',
    packs: [
      { amount: 60, price: 35 },
      { amount: 330, price: 179 },
      { amount: 1090, price: 579, bonus: 60 },
      { amount: 2240, price: 1150 },
      { amount: 3880, price: 1950 },
      { amount: 8080, price: 3990, bonus: 400 },
    ],
  },
  {
    id: 'mobile-legends',
    name: 'Mobile Legends',
    aliases: ['โมบายเลเจนด์', 'มือถือเลเจนด์', 'mlbb', 'ml'],
    currency: 'เพชร',
    category: 'MOBA',
    idKind: 'numeric',
    needsServer: true,
    servers: ['2001', '2002', '2003', '2004', '2005'],
    uidMin: 8,
    uidMax: 11,
    uidHelp:
      'เปิดเกม Mobile Legends แล้วแตะรูปโปรไฟล์มุมซ้ายบน จะเห็น UID และ Server ID ในวงเล็บ เช่น 123456789 (2001)',
    packs: [
      { amount: 50, price: 35 },
      { amount: 150, price: 99, bonus: 5 },
      { amount: 275, price: 175 },
      { amount: 565, price: 349 },
      { amount: 1150, price: 690, bonus: 50 },
      { amount: 2900, price: 1690 },
    ],
  },
  {
    id: 'roblox',
    name: 'Roblox',
    aliases: ['รอบล็อกซ์', 'roblox'],
    currency: 'Robux',
    category: 'Sandbox',
    idKind: 'username',
    needsServer: false,
    uidMin: 0,
    uidMax: 0,
    uidHelp:
      'ใช้ Username ที่คุณใช้ล็อกอิน Roblox ไม่ใช่ชื่อที่แสดงในเกม และไม่ใช่ตัวเลข UID',
    packs: [
      { amount: 80, price: 35 },
      { amount: 400, price: 169 },
      { amount: 800, price: 329, bonus: 40 },
      { amount: 1700, price: 679 },
      { amount: 4500, price: 1750 },
      { amount: 10000, price: 3790, bonus: 500 },
    ],
  },
  {
    id: 'codm',
    name: 'Call of Duty: Mobile',
    aliases: ['โคด', 'ซีโอดีเอ็ม', 'codm', 'cod'],
    currency: 'CP',
    category: 'FPS',
    idKind: 'numeric',
    needsServer: false,
    uidMin: 8,
    uidMax: 12,
    uidHelp:
      'เปิดเกม Call of Duty: Mobile แล้วแตะไอคอนโปรไฟล์มุมซ้ายบน เลข UID จะอยู่ใต้ชื่อ',
    packs: [
      { amount: 80, price: 35 },
      { amount: 420, price: 179 },
      { amount: 880, price: 349, bonus: 40 },
      { amount: 2400, price: 899 },
      { amount: 5000, price: 1850 },
      { amount: 10800, price: 3790 },
    ],
  },
  {
    id: 'delta-force',
    name: 'Delta Force',
    aliases: ['เดลต้า', 'delta'],
    currency: 'Delta Coin',
    category: 'FPS',
    idKind: 'numeric',
    needsServer: false,
    uidMin: 8,
    uidMax: 12,
    uidHelp:
      'เปิดเกม Delta Force แล้วไปที่แท็บโปรไฟล์ เลข UID จะอยู่ใต้ชื่อ operator',
    packs: [
      { amount: 60, price: 35 },
      { amount: 300, price: 169 },
      { amount: 680, price: 349 },
      { amount: 1500, price: 749, bonus: 80 },
      { amount: 3280, price: 1590 },
      { amount: 6800, price: 3190 },
    ],
  },
  {
    id: 'honor-of-kings',
    name: 'Honor of Kings',
    aliases: ['ออเนอร์ออฟคิงส์', 'honor', 'hok'],
    currency: 'Token',
    category: 'MOBA',
    idKind: 'numeric',
    needsServer: true,
    servers: ['SEA', 'Global'],
    uidMin: 8,
    uidMax: 10,
    uidHelp:
      'เปิดเกม Honor of Kings แล้วแตะรูปโปรไฟล์มุมซ้ายบน เลข UID จะอยู่ใต้ชื่อผู้เล่น',
    packs: [
      { amount: 80, price: 35 },
      { amount: 500, price: 199, bonus: 20 },
      { amount: 1000, price: 379 },
      { amount: 2500, price: 899 },
      { amount: 5000, price: 1750 },
      { amount: 10000, price: 3390, bonus: 600 },
    ],
  },
  {
    id: 'garena-undawn',
    name: 'Garena Undawn',
    aliases: ['อันดอว์น', 'เกรียน่า', 'undawn'],
    currency: 'Credits',
    category: 'RPG',
    idKind: 'numeric',
    needsServer: false,
    uidMin: 8,
    uidMax: 12,
    uidHelp:
      'เปิดเกม Undawn แล้วแตะรูปโปรไฟล์มุมซ้ายบน เลข UID จะอยู่ใต้ชื่อ survivor',
    packs: [
      { amount: 60, price: 35 },
      { amount: 300, price: 169 },
      { amount: 680, price: 349 },
      { amount: 1480, price: 729 },
      { amount: 3280, price: 1550, bonus: 200 },
      { amount: 6480, price: 2990 },
    ],
  },
] as const satisfies readonly Game[]

export const GAMES: readonly Game[] = GAME_DATA

export type GameId = (typeof GAME_DATA)[number]['id']

export const GAME_CATEGORIES: readonly Game['category'][] = [
  'MOBA',
  'FPS',
  'RPG',
  'Battle Royale',
  'Sandbox',
]

export const GAME_CATEGORY_LABELS: Record<Game['category'], string> = {
  MOBA: 'MOBA',
  FPS: 'FPS',
  RPG: 'RPG',
  'Battle Royale': 'แบทเทิลรอยัล',
  Sandbox: 'แซนด์บ็อกซ์',
}

export function getGame(id: string): Game | undefined {
  return GAMES.find((game) => game.id === id)
}

export function isGameId(id: string): id is GameId {
  return GAMES.some((game) => game.id === id)
}
