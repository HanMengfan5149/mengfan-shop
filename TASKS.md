# TASKS (v3) – feed ONE task per AI session

Start every session with: "Read AGENTS.md and DESIGN.md (DESIGN.md wins on design). Do Task N from TASKS.md. Plan first, wait for my OK. Do not commit."
After each task: test in browser and run `npm run build`, then commit.
Tasks 1 (foundation) is already done.

## Task 2 – Types and mock data
`types/index.ts`, `data/games.ts` (12 games: id, name, currency, category, needsServer, servers, uidMin, uidMax, uidHelp text, packs with price), `data/accounts.ts` (12 listings: highlights, price, stock, warrantyDays, deliveryMinutes, verifiedChecklist), `data/vouchers.ts`, `lib/format.ts`, `lib/validate.ts` (UID validation returning a Thai error message).
Done when: build passes; every game has uidHelp text.

## Task 3 – Shared components
`ArtSlot` (neutral placeholder per DESIGN.md Part B), `GameCard`, `PackageButton`, `AccountCard` (with warranty badge + stock state), `StepHeader`, `ConfirmDialog` (accessible modal), `Toast`, `Badge`.
Done when: temporary `/dev` route shows all components in every state (hover, selected, disabled, sold-out).

## Task 4 – TopUpFlow component
Build the full flow from DESIGN.md Part A: game chips + search, UID with "?" help + inline validation, packages, contact field, total, confirm dialog, mock success. Works standalone with props (initial game). Sticky bottom bar on mobile.
Done when: wrong UID is blocked with a clear message; confirm dialog shows all details; keyboard-only works.

## Task 5 – Home page
Assemble per "Home structure" in DESIGN.md using ArtSlot placeholders and TopUpFlow in the hero. No decorative effects beyond Micro-details.

## Task 6 – Top-up pages
`/topup` (search + category chips + game grid) and `/topup/:gameId` (TopUpFlow with game preselected + game info + FAQ for that game).

## Task 7 – Cart and checkout (mock)
CartContext (useReducer + localStorage), cart page, payment method choice (PromptPay, bank transfer, TrueMoney), reuse ConfirmDialog, success saves to `/orders`.

## Task 8 – ID marketplace
`/ids` with filters/sort and `/ids/:id` detail page with verified checklist, delivery steps, Covered / Not covered box, warranty, trust signals.

## Task 9 – Trust pages and content
"How we protect your order" explainer (home section + `/protection` page), FAQ content, reviews component with "ซื้อจริง" tag, contact/LINE banner slot.

## Task 10 – Vouchers and Orders
`/vouchers` and `/orders` (from localStorage) with empty states.

## Task 11 – Polish
360/768/1280 pass, focus states, reduced motion, page titles, 404, layout shift, long-Thai-text overflow check.

## Task 12 – Cleanup
Remove `/dev`, unused code. README with run instructions and a list of backend endpoints needed later (list only).
