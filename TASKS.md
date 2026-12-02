# TASKS – feed ONE task per AI session

Start every session with: "Read AGENTS.md. Do Task N from TASKS.md. Plan first, wait for my OK."
After each task: test in browser, then `git add . && git commit -m "..."`.

## Task 1 – Foundation
Set up Tailwind tokens in `index.css`, fonts, React Router with empty pages for every route, `Navbar` (logo, links, cart count) and `Footer`, layout wrapper. Dark/light via prefers-color-scheme.
Done when: all routes open, navbar works on mobile (hamburger), no console errors.

## Task 2 – Types and mock data
Create `types/index.ts`, `data/games.ts` (12 games, 3-6 packs each), `data/accounts.ts` (12 listings), `data/vouchers.ts`, `lib/format.ts`.
Done when: `npm run build` passes; data is typed.

## Task 3 – Shared components
`GameArt` (gradient + letter), `GameCard`, `TiltCard`, `PackageButton`, `AccountCard`, `Marquee`, `CountUp`, `Toast`.
Done when: a temporary `/dev` route shows every component.

## Task 4 – Home page
Hero with typing text + quick top-up box (game select, UID, packs, total), marquee, popular games grid, ID marketplace teaser with chips, stats count-up, 4 steps, scroll reveal.
Done when: matches the prototype look; works at 360px.

## Task 5 – Top-up pages
`/topup` with search and category chips. `/topup/:gameId` with UID + server field, validation, help text, package picker, sticky summary on mobile, add to cart.

## Task 6 – Cart context + cart page
CartContext (useReducer + localStorage), add/remove/quantity, `/cart` list with total, empty state, mock checkout with payment method choice (PromptPay, bank transfer, TrueMoney) and fake success screen that saves to `/orders`.

## Task 7 – ID marketplace
`/ids` with filters (game, price range, rank) and sort. `/ids/:id` detail page with highlights, stock, buy button, trust/warranty note.

## Task 8 – Vouchers + Orders
`/vouchers` page and `/orders` history from localStorage, with empty states.

## Task 9 – Polish
Mobile pass at 360/768/1280, focus states, reduced motion, page titles, 404 page, image/layout shift, Lighthouse check.

## Task 10 – Cleanup
Remove `/dev` route, unused code, write README with run instructions and a list of backend endpoints that will be needed later (list only, no code).