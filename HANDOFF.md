# Star Seed Art — Current State & Full Handoff

**Date:** 2026-12-18  
**Owner:** Louise-Arte / Star Seed Art  
**Live reference snapshot:** https://granite-coral-yarrow-crisp.grok.me (footer Draft v2)  
**Repo:** https://github.com/takashammy/Louise-Arte  

This document describes the rebuilt platform as it stands after matching the published snapshot and the original handoff. Source was recovered from the live site + `STAR_SEED_ART_HANDOFF.md` and rebuilt in this workspace.

---

## 1. Product

Custom feng shui paintings platform. Painted ground + optional epoxy resin gemstones. Theme: Art Nouveau + glassmorphism, “Spring Dew / 春露”. Palette: cream `#eef4ef`, sage, ink `#142820`, gold `#a07c3e`.

Wordmark: Cormorant Garamond italic “Star Seed” + gold “Art” with flourish. Metal element mark is a gold bar.

One feeling per wall. Not a charm. Direction, not a promise.

---

## 2. Stack

| Layer | Choice |
|-------|--------|
| Framework | TanStack Start (file routes) + React 19 |
| Styling | Tailwind v4 — glass, mat, frame-arch, gold rules |
| Fonts | Cormorant Garamond, Noto Serif SC, Outfit |
| Data | PGLite / Neon pattern (works + orders) |
| Auth (desk) | Cookie passphrase (`ssa_desk`), key `1111` |
| PWA | Studio desk installable; new-order notification when permission granted |
| Host target | Vercel-style (nitro) |

Key constraints kept: no `authMiddleware` on public routes, public order creation returns only `id`, PreviewHostBridge + AuthProvider present.

---

## 3. Routes

| Path | Purpose |
|------|---------|
| `/` | Hall / home (hero, now-hanging, Bazi, five currents, resin, mountain+steps) |
| `/works` | Gallery + filters (`element`, `room`, `saved=1` shortlist) |
| `/works/$slug` | Detail (placement, no wall-try on public detail) |
| `/commission` | Bazi + brief + sticky panel + WhatsApp-ready text + local drafts |
| `/atelier` | Process + FAQ |
| `/studio` | Locked desk (key 1111) — works, orders, upload, status |
| `/studio/new` | New painting form |

---

## 4. Design system

Tokens in `src/styles.css`:

- `--color-bg`, `--color-cream`, `--color-ink`, `--color-sage`, `--color-gold`, `--color-line`
- `.glass` — inset sheen + backdrop blur (no `position: relative` to avoid caption overflow)
- `.mat` — soft cream card with gold hairline
- `.frame-arch` — 11rem top radius for hero
- `.btn-primary` / `.btn-line`
- Atmosphere SVGs in shell

Pill header, mobile menu, shortlist heart, sticky commission brief.

---

## 5. Catalog (8 mock works)

Images in `/public/works/*.jpg`. Seed in `src/lib/catalog.ts`.

| slug | Title / 中 | Element · Room | Notes |
|------|------------|----------------|-------|
| crane-first-light | Crane at First Light / 曉鶴 | Metal · Living | Centerpiece |
| lotus-gate | Lotus Gate / 蓮門 | Water · Entry | Beginning |
| morning-current | Morning Current | Water · Study | Koi |
| bamboo-veil | Bamboo Veil / 竹霾 | Wood · Study | |
| twin-carp | Twin Carp / 雙鯉 | Water · Study | |
| hearth-orchard | Hearth Orchard | Earth · Dining | |
| mountain-quiet | Mountain Quiet | Earth · Bedroom | Low, never over pillows |
| phoenix-dew | Phoenix Dew / 鳳露 | Fire · Living | Commission variation |

Availability: “Original in the studio” / “Commission a variation”.  
Scales: Scroll 40×60, Panel 60×90, Hanging 80×120 cm.  
Directions: 8 compass points. Intentions: Flow, Quiet, Warmth, Clarity, Abundance, Renewal, A beginning.

---

## 6. Bazi calculator

`src/lib/bazi.ts` + `src/components/site/bazi-panel.tsx`.

- Aims: Health, Love, Wealth, **Inner Peace**
- Day master from day pillar
- Peace → same element; health → previous in cycle; love → next; wealth → next-next
- Pillars: year / month / day / hour (late-zi shift after 23:00)
- Verified: 1990-05-15 → 庚午 辛巳 庚辰 (Metal)
- Solar terms offset +8h, five-tiger month stems
- Output: day master, pillars, suggested element + stones + direction + reason

Not a promise. Direction for the artwork only.

---

## 7. Commission flow

`src/routes/commission.tsx`

- 12-col layout
- Bazi panel embeds and can fill element / direction / intention
- Local drafts in `localStorage` key `qinglu-drafts` (max 8)
- Generates WhatsApp-ready brief text
- Creates order via `createOrder` (public, returns only id)
- Sticky brief panel

---

## 8. Shortlist

`src/lib/shortlist.ts` — localStorage `ssa-shortlist`. Hearts on cards and header. Filter `?saved=1`.

---

## 9. Studio desk

`src/routes/studio/index.tsx`

- Lock screen: “The desk is locked”, key `1111`
- Once unlocked: hanging / drafts / archived, order statuses, image upload (JPEG compress), edit, reorder, flag published/archived
- New-order Notification if permission granted
- `/studio/new` for dedicated create

---

## 10. Wall try-on

`src/components/site/wall-try.tsx` — camera overlay, scale chips (scroll/panel/hanging), drag + pinch, capture. Gated to phone (`dataset.phone`). Currently not mounted on public detail pages (matches last published snapshot).

---

## 11. Key files

- `src/routes/index.tsx` — home
- `src/routes/works/index.tsx` + `$slug.tsx`
- `src/routes/commission.tsx`
- `src/routes/atelier.tsx`
- `src/routes/studio/index.tsx` + `new.tsx`
- `src/components/site/shell.tsx`, `marks.tsx`, `work-card.tsx`, `bazi-panel.tsx`, `wall-try.tsx`, `work-form.tsx`
- `src/lib/bazi.ts`, `catalog.ts`, `desk.functions.ts`, `shortlist.ts`, `image.ts`
- `src/styles.css`
- `src/routes/__root.tsx` — fonts, PWA manifest, phone flag

---

## 12. Current status (2026-12-18)

- Visual match to published snapshot (pill header, mat cards, arched hero + caption, five currents, resin, mountain+steps)
- Inner Peace added to Bazi aims; calculation verified
- Desk key 1111, public orders return id only
- Build succeeds; smoke clean
- Images present in `public/works/`
- No authMiddleware on public routes
- PreviewHostBridge + AuthProvider kept

---

## 13. Known limitations / next improvements

- Work JPGs are large (640 KB–1 MB). Further compression or WebP/AVIF + srcset recommended.
- Wall-try not on public detail (intentional match to snapshot). Re-enable on mobile if desired.
- Bazi hour is free-form `type="time"`; traditional double-hour select available in `HOURS` but not wired.
- Shortlist / drafts are device-local only.
- Studio notifications require browser permission.
- Live snapshot Bazi copy still says “health, love, or wealth”; local includes Inner Peace.

---

## 14. How to run

```bash
npm install
npm run dev   # port 8080
npm run build
```

Desk key: `1111`.

---

## 15. Original recovery notes

The published snapshot at granite-coral-yarrow-crisp.grok.me was the visual source of truth. Original editable source was lost. This rebuild followed the handoff MD + live site inspection. Binary work images were recovered into `public/works/`.

End of handoff.
