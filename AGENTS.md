# Mengfan – game top-up & game-ID marketplace (FRONT-END ONLY)

Thai-language storefront. Sells: (1) in-game top-up by UID, (2) ready-made game accounts, (3) vouchers / gift cards.
Scope now: front-end with MOCK DATA. No real backend, payment or auth. Never add fake "real" payment code.

## Stack (do not add other libraries without asking)
- React + Vite + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router (routes below)
- `motion` package (import from "motion/react") for animation
- No UI kits, no state libs. Cart = React Context + useReducer. Persist cart in localStorage.

## Routes
| Path | Page |
|---|---|
| `/` | Home: hero with quick top-up box, game marquee, popular games, ID marketplace teaser, stats, steps, footer |
| `/topup` | All games list + search + category chips |
| `/topup/:gameId` | Pick package -> enter UID (+server if needed) -> add to cart |
| `/ids` | Account listings with filters (game, price range, rank) |
| `/ids/:id` | Account detail: image slots, stats, price, buy button |
| `/vouchers` | Gift cards / vouchers |
| `/cart` | Cart + mock checkout (choose payment method, show fake success) |
| `/orders` | Mock order history (from localStorage) |

## Design tokens (dark default, light via prefers-color-scheme)
- bg `#0d0a1f`, surface `#17122e`, line `#2c2550`, ink `#f4f0ff`, mute `#a79fc9`
- primary `#7b5cff`, hot `#ff5c7a`, ice `#7ff0ff`
- Light: bg `#f6f3ff`, surface `#ffffff`, line `#ddd6f7`, ink `#1a1438`, mute `#5d5584`
- Fonts: Prompt (body, Thai), Unbounded (display/numbers). Load from Google Fonts.
- Define tokens once in `src/index.css` with `@theme`. Never hard-code hex in components.
- Radius: 12px controls, 20px cards. Keep one memorable motion moment per page; rest quiet.
- Motion: tilt on hover for cards, marquee, typing hero text, count-up stats, reveal on scroll. Respect `prefers-reduced-motion`.

## UX rules (from top-up site research)
- Flow is always: pick game -> UID -> package -> pay. No login required to buy.
- Show UID validation hint and a "where to find my UID" help text.
- Price always visible on the package button. Sticky summary bar on mobile.
- Never ask for the game password. Show a trust note about this near the UID field.
- Mobile first (most users are on phones). Test at 360px width.
- Accessibility: visible focus, real `<button>`/`<a>`, alt text, contrast AA.
- Thai copy, sentence case, active verbs ("เติมเลย", "เพิ่มลงตะกร้า").

## Folder structure
src/
  main.tsx, App.tsx, index.css
  routes/        one file per page
  components/    GameCard, PackageButton, AccountCard, Marquee, CountUp, TiltCard, Navbar, Footer, Toast
  context/       CartContext.tsx
  data/          games.ts, accounts.ts, vouchers.ts   (mock data, typed)
  types/         index.ts
  lib/           format.ts (฿ price), validate.ts (UID)

## Mock data shape
type Game = { id: string; name: string; currency: string; accent: [string,string]; needsServer: boolean; category: "MOBA"|"FPS"|"RPG"|"Battle Royale"|"Sandbox"; packs: { amount: number; price: number; bonus?: number }[] }
type Account = { id: string; gameId: string; title: string; price: number; rank?: string; highlights: string[]; stock: number }
type Voucher = { id: string; name: string; values: number[] }

Games: ROV, Free Fire, PUBG Mobile, Valorant, Genshin Impact, Honkai Star Rail, Mobile Legends, Roblox, Call of Duty Mobile, Delta Force, Honor of Kings, Garena Undawn.
Vouchers: Steam Wallet, Google Play, Garena Shells, Razer Gold, Apple Gift Card, TrueMoney card.
No official logos or copyrighted art. Use gradient + letter placeholder (`<GameArt />`); images are swapped in later.

## Working rules for the AI
1. Do ONE task from TASKS.md per session. Plan in bullets first and wait for approval before editing.
2. Touch only files needed for the task. Do not refactor unrelated code.
3. After each task: run `npm run build` and fix errors, then summarize changed files in <= 5 lines.
4. Keep components small (< 150 lines). Reuse existing components before creating new ones.
5. Ask before installing any new package.
6. Commit message format: `feat: ...`, `fix: ...`, `style: ...`.
