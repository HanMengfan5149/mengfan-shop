import { formatNumber, formatTHB } from '../lib/format'
import type { Game } from '../types'

/**
 * Per-game FAQ. Answers only restate facts from `data/games.ts`
 * (packs, currency, servers, ID kind) — no invented mechanics or delivery rules.
 */
export type GameFaqItem = {
  id: string
  question: string
  answer: string
}

function packLine(game: Game, amount: number, price: number, bonus?: number): string {
  const line = `${formatNumber(amount)} ${game.currency} ราคา ${formatTHB(price)}`
  return bonus === undefined ? line : `${line} (โบนัส +${formatNumber(bonus)})`
}

function idAnswer(game: Game): string {
  if (game.idKind === 'riot-id') return 'ใช้ Riot ID ของบัญชี'
  if (game.idKind === 'username') return 'ใช้ Username ของบัญชี'
  return `ใช้ UID เป็นตัวเลข ${game.uidMin}–${game.uidMax} หลัก`
}

export function getGameFaq(game: Game): readonly GameFaqItem[] {
  const bonusPacks = game.packs.filter((pack) => pack.bonus !== undefined)

  return [
    {
      id: `${game.id}-packs`,
      question: `แพ็กเกจของ ${game.name} มีอะไรบ้าง?`,
      answer: game.packs
        .map((pack) => packLine(game, pack.amount, pack.price, pack.bonus))
        .join(' · '),
    },
    game.needsServer
      ? {
          id: `${game.id}-servers`,
          question: `${game.name} มีเซิร์ฟเวอร์อะไรบ้าง?`,
          answer: `ข้อมูลตัวอย่างระบุเซิร์ฟเวอร์: ${(game.servers ?? []).join(' · ')}`,
        }
      : {
          id: `${game.id}-servers`,
          question: `${game.name} ต้องกรอกเซิร์ฟเวอร์ไหม?`,
          answer: 'ไม่ต้อง ข้อมูลเกมระบุว่าเกมนี้ไม่มีเซิร์ฟเวอร์ให้เลือกตอนเติม',
        },
    {
      id: `${game.id}-id-kind`,
      question: 'ต้องกรอกข้อมูลแบบไหน?',
      answer: idAnswer(game),
    },
    {
      id: `${game.id}-bonus`,
      question: `มีแพ็กเกจโบนัสของ ${game.name} ไหม?`,
      answer:
        bonusPacks.length > 0
          ? bonusPacks
              .map((pack) => packLine(game, pack.amount, pack.price, pack.bonus))
              .join(' · ')
          : `ข้อมูลตัวอย่างยังไม่มีแพ็กเกจโบนัสของ ${game.name}`,
    },
  ]
}
