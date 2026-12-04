# DESIGN.md – Mengfan (v3, replaces all earlier design notes)

Two parts. PART A (UX) is locked. PART B (UI) is provisional: do NOT invent decorative visuals. Build structure and behavior; keep visuals neutral until real brand art exists.

---
# PART A – UX (locked)

## Principles
1. A customer must finish a top-up without thinking. One page, numbered steps, no account required.
2. Be honest about risk. Say what is protected AND what is not.
3. Every price is visible before payment. Wrong-UID mistakes are prevented before payment.
4. Effects are tiny details only (see Micro-details).

## Top-up flow (one component `TopUpFlow`, reused on Home and `/topup/:gameId`)
1. Choose game (search + chips).
2. Enter UID (+ server if the game needs it). A "?" button beside the field opens per-game help on where to find the UID. Inline validation: digits only, length range per game, hint turns green/red, error says exactly what is wrong.
3. Choose package. Price shown on every package button.
4. Contact for receipt: LINE ID or email (one required).
5. Total + primary button "ตรวจสอบและชำระเงิน".
6. Confirm dialog before payment: game, UID (+server), package, total, contact. Warning: "UID ผิดจะเติมเข้าบัญชีอื่น และคืนเงินไม่ได้". Buttons: "แก้ไข" / "ตรวจแล้ว ถูกต้อง".
7. Mock success screen: order number + delivery estimate.
Later option: gift mode (friend's UID).
Mobile: sticky bottom bar with total + primary button.

## Game ID marketplace UX
- Listing card: title, up to 3 highlights, price, stock ("เหลือ N ชิ้น" / dimmed "สินค้าหมด"), warranty badge ("ประกัน N วัน"), delivery estimate.
- Detail page: verified checklist, what you receive (info delivered via chat), warranty period, Covered / Not covered box, 4-step delivery explanation, shop trust signals (order count, rating), buy button.
- Not covered, written plainly: change of mind after delivery, trades outside the shop, in-game bans or publisher actions, problems caused by the buyer sharing the account.
- Filters: game, price range, rank, in-stock only. Sort: price, newest.

## Trust (honest, specific)
- Trust strip: only real facts ("ไม่ขอรหัสผ่านเกม", delivery estimate, support hours, LINE link).
- "How we protect your order" explainer in 3-4 steps, plus its limits.
- Reviews with "ซื้อจริง" tag, score, count. FAQ accordion. Never claim official partnership.
- All numbers are mock data now; footer says so.

## Micro-details (the only motion allowed)
- Card hover: border lightens and surface shifts one tone. No lift, no shadow, no glow.
- Buttons scale to 0.97 on press.
- Selected game/package: border + soft background, 150ms.
- Total price pops for 250ms when it changes.
- Cart badge scales in; toast on add-to-cart.
- Input border turns green/red on validation.
- One-time 400ms content fade-in on load.
- All off under `prefers-reduced-motion`.
- Forbidden: marquees, particles, cursor glow, 3D tilt, count-up stats, floating mascot, countdown timers, parallax.

## Accessibility and mobile
Design at 360px first. Tap targets >= 44px. Real buttons/links, visible focus, AA contrast, min text 13px, Thai line-height >= 1.6. Test long Thai strings for overflow.

---
# PART B – UI (provisional, art-led)

## Why
Shops that look designed are carried by their own artwork (mascot, banners, cover art), not by gradients and cards. Until Mengfan has its own art, keep the UI restrained and honest rather than faking it.

## Image slots (build now, fill later)
`ArtSlot` component: props `ratio`, `label`, optional `src`. Without `src` it renders a flat neutral surface with a small label such as "ภาพปก 3:4". NO gradients, NO giant letters, NO glow. Slots:
- Hero banner (16:6 desktop, 4:3 mobile)
- Mascot (square, transparent PNG), hero only and only once real art exists; never in the header
- Category banners x4 (2:1)
- Game covers (3:4)
- Account cards (4:3)
- Support banner (5:1)
Reserve sizes so nothing shifts when art arrives.

## Shape, color and layout (owner feedback on the v2 mockup; these OVERRIDE anything else in this file)
- Logo: plain text wordmark "MENGFAN" (Mitr, letter-spaced). NO animal, NO mascot illustration, NO icon inside a rounded square. A mascot appears only when real art exists, and never in the header.
- Corners: nearly square. Cards, inputs, buttons, images = 4px. Badges = 2px. No pills, no fully rounded buttons, no radius above 6px anywhere.
- Color: muted, not saturated. Accent is used ONLY for the primary button, prices, selected state and small labels (under ~5% of any screen). No orange-tinted backgrounds, no colored gradients.
- Hover/focus: NO box-shadow, NO glow, NO lift/translate. Hover = border lightens + surface moves one tone lighter. Selected = 2px solid accent border. Keyboard focus = 2px outline.
- Not empty, not noisy: dense layout, section padding 40-56px (never 80+), 1px hairline dividers, alternating bands of bg and surface, each section has a title row with a right-aligned "ดูทั้งหมด" link. Fill rows: game grids use counts that complete the row (6/8/12), never leave an orphan card.
- Layout: 12-column grid, container max 1200px, gutters 16px mobile / 24px desktop, equal card heights per row, aligned text baselines, price in the same position on every card.
- Header is complete (wordmark, nav, search, cart). Footer is complete (contact, policy links, payment methods, mock-data notice).

## Provisional tokens (edit only in `src/index.css`)
bg `#121110`, surface `#1a1816`, surface-2 `#221f1c`, line `#2e2a26`, ink `#f2ede6`, mute `#9a9189`, accent `#e0762f`, accent-hover `#ec8944`, highlight `#cfae5a` (rarely), danger `#d96a5f`, success `#4aa874`, on-accent `#17100a`. Fonts: Mitr (headings), Prompt (body). Radius: 4px.

## Anti-template rules
- No "gradient card + giant letter" placeholders. No shadows or glow at all.
- No centered hero with two buttons and three green ticks. Hero = left: headline + compact TopUpFlow; right: hero art slot.
- Do not give every section the same card. Vary density: wide banner, tight game grid, list-style account rows.
- Max two accent colors per screen. No purple gradients. No emoji as icons; use simple line SVG icons.
- Plain, specific headings. No marketing filler.
- Real content density: prices, stock, times, warranty. Hide empty sections.
- Hierarchy by size and spacing first, borders second, color last.

## Home structure
1. Header (text wordmark, nav, search, cart)
2. Hero: headline + compact TopUpFlow + hero art slot
3. Support banner slot (LINE / Facebook)
4. Category banners x4 (เติมเกม, ไอดีเกม, บัตรเติมเงิน, โปรโมชัน)
5. Popular games grid (cover slots, HOT/NEW badge, "เริ่ม ฿")
6. Account marketplace preview (4 cards)
7. How protection works (3-4 steps + limits)
8. Reviews summary + 3 reviews
9. FAQ accordion
10. Footer (contact, policies, mock-data notice)

## Mistakes to avoid
Clipped headings, empty sections, missing images on sold-out items, text baked into images, huge blank gaps. Keep all text as HTML.
