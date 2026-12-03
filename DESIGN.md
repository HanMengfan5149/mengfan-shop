# DESIGN.md – Mengfan visual direction (overrides the design section of AGENTS.md)

## Direction in one line
Dark, warm, loud, mascot-led game storefront. Think "arcade at night": near-black warm background, ember-orange energy, big banner tiles, visible social proof.
Mix: 70% bold dark-orange shop feel, 20% live/animated store elements, 10% clean portrait game-card grid.
Do NOT copy any specific shop's layout, art, copy or colors. Take principles only.

## What changes from the first scaffold
- Remove the gradient square "M" logo. Use a text wordmark "MENGFAN" (heavy display font) + a `<Mascot />` slot.
- Remove purple/violet gradients and the light theme. Dark only (`color-scheme: dark`).
- Stop making everything equally rounded and equally weighted. Use ONE strong focal point per section.

## Tokens (define in `src/index.css` `@theme`; never hard-code colors)
- bg `#120d0b`, surface `#1c1411`, surface-2 `#261a15`, line `#3a2a22`
- ink `#fff4ea`, mute `#b8a496`
- primary (ember) `#ff6b1a`, primary-hover `#ff8438`, gold `#ffc83d`, danger `#ff3d4f`, success `#35d07f`
- Glow: `0 0 0 1px primary, 0 10px 40px -10px primary` (use only on hover/active and the main CTA)
- Radius: 10px controls, 16px cards, 999px badges only
- Fonts: **Mitr** (Thai display, headings, weight 500-600), **Prompt** (body, weights 400/500/700). Load from Google Fonts. Numbers in stats use Mitr.
- Type scale: h1 clamp(2rem,5vw,3.5rem); body 16px; min text size 13px; Thai needs line-height >= 1.6
- Contrast: body text AA minimum on every surface.

## Home page structure (Task 4)
1. Trust/announcement strip (1 line: "เติมไว 24 ชม. · ไม่ขอรหัสผ่านเกม")
2. Hero: left = headline + 1-line sub + 2 CTAs (primary "เลือกซื้อสินค้า", secondary "ดูไอดีเกม") + small rating line; right = `<Mascot />` with soft glow and slow float. Below: 3-4 stats (orders, products, members, avg. top-up time) with count-up.
3. Support banner strip (LINE / Facebook placeholders) – a wide banner with a CTA, text as real HTML.
4. Category tiles: 4 large banner tiles (เติมเกม, ไอดีเกม, บัตรเติมเงิน, สุ่มกาชา/โปรโมชัน). Each = gradient art + big title + arrow. Hover: lift + glow border.
5. Live strip: "เติมล่าสุด" auto-scrolling ticker (masked usernames, game, amount, "x นาทีที่แล้ว"). Mock data.
6. Flash sale row with countdown timers (mock end times).
7. Popular games: portrait cards 3:4, HOT/NEW badge top-left, game name below, "เริ่ม ฿xx".
8. ID marketplace teaser: cards with price, highlights, "เหลือ N ชิ้น". Sold-out cards are dimmed, button disabled, label "สินค้าหมด" – never show a broken image.
9. Reviews: big score (e.g. 4.9) + 3 review cards + "เขียนรีวิว" button.
10. FAQ accordion (4-5 items, keyboard accessible).
11. Footer.

## Components
- Game card: aspect 3/4, `GameArt` placeholder fills the card; 1px line border; hover = translateY(-4px) + glow border + slight tilt. Badge top-left, region tag optional.
- Product/account card: art top, title (2 lines max, truncate), price in Mitr + ember color, stock text, full-width button.
- Buttons: primary = ember background, dark text OR white text (check AA), 10px radius; secondary = 1px line outline. One primary button per viewport area.
- Badges: HOT (danger), NEW (gold on dark), SALE (ember).
- Section titles: small eyebrow label (ember, uppercase Latin) + big Thai heading. Keep spacing generous: 64-96px between sections desktop, 40-56px mobile.

## Motion (keep it purposeful)
- Hero moment: mascot float (translateY 0 to -10px, 4s ease-in-out infinite) + glow pulse.
- Marquee ticker, countdowns, stat count-up on first view, card hover tilt, scroll reveal (fade+rise 24px).
- Everything respects `prefers-reduced-motion`.
- No animation that delays access to content or buttons.

## Art rules (copyright-safe)
- No official game art, logos or screenshots. `GameArt` = per-game accent gradient + giant initial letter + subtle geometric pattern. Keep `accent: [string,string]` per game in data.
- Mascot: `<Mascot />` loads `/public/mascot/mascot.png` (transparent PNG). Until that file exists, render a simple original SVG silhouette placeholder. Never block layout on the image; reserve its size to avoid layout shift.
- All text stays as HTML text, never baked into images.

## Mobile (design at 360px first)
- 2-column game grid, category tiles stacked 2x2, hero stacks (mascot below text, smaller).
- Sticky bottom bar on top-up pages showing price + primary button.
- Tap targets >= 44px.

## Mistakes to avoid (seen on reference shops)
- Clipped or overflowing headings; always test long Thai strings at 360px.
- Empty sections with no content; hide a section if it has no data.
- Missing images for sold-out items; always render the placeholder.
- Huge blank areas from lazy content; reserve heights.
