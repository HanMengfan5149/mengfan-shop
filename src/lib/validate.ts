import type { Game } from '../types'

/**
 * ID validation for the top-up flow. Rules branch on `game.idKind`:
 * - numeric  : digits only, length between uidMin and uidMax
 * - riot-id  : `Name#Tag`, name 3-16 chars, tag 3-5 alphanumeric chars
 * - username : 3-20 chars, letters/digits/underscore only
 */

export type UidErrorCode =
  | 'empty'
  | 'not-digits'
  | 'too-short'
  | 'too-long'
  | 'riot-format'
  | 'riot-name'
  | 'riot-tag'
  | 'username-format'

export type UidResult =
  | { ok: true; value: string }
  | { ok: false; code: UidErrorCode; message: string }

/** Letters (incl. Thai tone marks) + digits, spaces and underscore. */
const RIOT_NAME = /^[\p{L}\p{M}\p{N} _]{3,16}$/u
const RIOT_TAG = /^[A-Za-z0-9]{3,5}$/
const USERNAME = /^[A-Za-z0-9_]{3,20}$/

/** Label used in hints: what exactly does the player type? */
export function idLabel(game: Game): string {
  if (game.idKind === 'riot-id') return 'Riot ID'
  if (game.idKind === 'username') return 'Username'
  return 'UID'
}

/**
 * Normalises a pasted or blurred ID before validation.
 * Numeric IDs drop spaces and dashes; other kinds are only trimmed, so
 * mistakes stay visible to the user instead of being silently rewritten.
 */
export function normalizeUid(raw: string, game: Game): string {
  if (game.idKind !== 'numeric') return raw.trim()
  return raw.replace(/[\s-]/g, '')
}

function numericError(game: Game, length: number): UidResult {
  const tooShort = length < game.uidMin
  const suffix = tooShort ? '' : ' (ยาวเกินไป)'
  return {
    ok: false,
    code: tooShort ? 'too-short' : 'too-long',
    message: `UID ของ ${game.name} ต้องมี ${game.uidMin}–${game.uidMax} หลัก ตอนนี้ ${length} หลัก${suffix}`,
  }
}

function validateNumeric(game: Game, value: string): UidResult {
  const digits = value.replace(/[\s-]/g, '')
  if (!/^\d+$/.test(digits)) {
    return {
      ok: false,
      code: 'not-digits',
      message: `UID ของ ${game.name} ต้องเป็นตัวเลขเท่านั้น ไม่มีตัวอักษรหรือสัญลักษณ์`,
    }
  }
  if (digits.length < game.uidMin || digits.length > game.uidMax) {
    return numericError(game, digits.length)
  }
  return { ok: true, value: digits }
}

function validateRiotId(value: string): UidResult {
  const hash = value.lastIndexOf('#')
  if (hash === -1) {
    return {
      ok: false,
      code: 'riot-format',
      message: 'Riot ID ต้องมี # คั่นระหว่างชื่อกับแท็ก เช่น Player#TH1',
    }
  }

  const name = value.slice(0, hash).trim()
  const tag = value.slice(hash + 1).trim()

  if (!RIOT_NAME.test(name)) {
    return {
      ok: false,
      code: 'riot-name',
      message: 'ชื่อ Riot ID ต้องมี 3–16 ตัว ใช้ได้เฉพาะตัวอักษร ตัวเลข ช่องว่าง และ _',
    }
  }
  if (!RIOT_TAG.test(tag)) {
    return {
      ok: false,
      code: 'riot-tag',
      message: 'แท็กหลัง # ต้องเป็นตัวอักษรหรือตัวเลข 3–5 ตัว เช่น #TH1',
    }
  }
  return { ok: true, value: `${name}#${tag}` }
}

function validateUsername(value: string): UidResult {
  if (!USERNAME.test(value)) {
    return {
      ok: false,
      code: 'username-format',
      message: 'Username ของ Roblox ต้องมี 3–20 ตัว ใช้ได้เฉพาะ a–z, 0–9 และ _ (ห้ามเว้นวรรค)',
    }
  }
  return { ok: true, value }
}

export function validateUid(raw: string, game: Game): UidResult {
  const value = raw.trim()
  if (value === '') {
    return {
      ok: false,
      code: 'empty',
      message: `กรอก ${idLabel(game)} ก่อนดำเนินการ`,
    }
  }

  if (game.idKind === 'riot-id') return validateRiotId(value)
  if (game.idKind === 'username') return validateUsername(value)
  return validateNumeric(game, value)
}

/**
 * Receipt contact: one of LINE ID or email. Anything containing "@" is treated
 * as an email; otherwise it must look like a LINE ID.
 */

export type ContactKind = 'email' | 'line'

export type ContactErrorCode = 'empty' | 'email' | 'line'

export type ContactResult =
  | { ok: true; value: string; kind: ContactKind }
  | { ok: false; code: ContactErrorCode; message: string }

const EMAIL = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/
const LINE_ID = /^@?[A-Za-z0-9._-]{4,20}$/

export function validateContact(raw: string): ContactResult {
  const value = raw.trim()
  if (value === '') {
    return {
      ok: false,
      code: 'empty',
      message: 'กรอก LINE ID หรืออีเมลเพื่อรับใบเสร็จ',
    }
  }

  // A leading "@" is the LINE ID prefix, not an email address.
  if (!value.startsWith('@') && value.includes('@')) {
    if (!EMAIL.test(value)) {
      return {
        ok: false,
        code: 'email',
        message: 'อีเมลไม่ถูกต้อง ตัวอย่าง name@email.com',
      }
    }
    return { ok: true, value, kind: 'email' }
  }

  if (!LINE_ID.test(value)) {
    return {
      ok: false,
      code: 'line',
      message: 'LINE ID ต้องมี 4–20 ตัว ใช้ได้เฉพาะ a–z, 0–9, จุด, _ และ -',
    }
  }
  return { ok: true, value, kind: 'line' }
}
