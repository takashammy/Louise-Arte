# Star Seed Art — Full Rebuild Handoff

**Date:** 2026-12-09  
**Owner context:** Built for a friend selling custom feng shui artwork (gemstones + epoxy resin).  
**Published live URL (source of truth for visuals & copy):**  
https://granite-coral-yarrow-crisp.grok.me  

**Status on publish:** Footer shows **Star Seed Art · Draft v2**  
**Important:** The live URL is a *hosted snapshot*. Editable source was lost with the app-builder sandbox. This handoff is the recovery spec. After rebuild, **download a zip immediately** and push to GitHub.

---

## 1. Product one-liner

Exhibition + commission platform for **Star Seed Art**: custom feng shui paintings, optional gemstones set in clear epoxy resin. Theme: **Art Nouveau + glassmorphism**, “Spring Dew / 春露”, freshness, celadon/ink/sage/gold/cream.

Brand wordmark: dramatic **Star Seed Art** (display serif + script flourish), ~50% larger than a normal nav logo. Metal element icon = **gold bar** (not diamond).

---

## 2. Stack (rebuild with these)

| Layer | Choice |
|--------|--------|
| Framework | **TanStack Start** (file routes) + React |
| Styling | **Tailwind v4** — glass panels, gold hairline borders, soft sage mist |
| Fonts | Cormorant Garamond (display), Noto Serif SC (Chinese), Outfit (UI) |
| Data | Server DB (PGLite/Neon pattern was used): works + orders + studio meta |
| Auth for desk | Passphrase cookie session (live build still shows **locked**; later change was key `1111`, then lock temporarily removed — pick one on rebuild) |
| PWA | Installable studio desk; service worker push for new quotations |
| Host | Original publish: `*.grok.me` (Vercel under the hood) |

Security note from original workspace: keep `@tanstack/react-start` **≥ 1.168.60**.

---

## 3. Public routes

| Path | Purpose |
|------|---------|
| `/` | Hall / home |
| `/works` | Gallery grid + filters (`?element=&room=`) |
| `/works/$slug` | Painting detail + placement + optional **Try on your wall** |
| `/commission` | Bazi calculator + open composition brief + sticky brief panel |
| `/atelier` | About process, FAQ |
| `/studio` | Owner desk PWA (works, orders) |
| `/studio/new` | Add new painting (dedicated page) |

Also: shortlist (localStorage), OG card `/og.jpg`, `/favicon.svg`.

---

## 4. Design system

**Palette:** cream ground `#eef4ef`-ish, ink text, sage muted, gold accents.  
**Glass:** `backdrop-filter`, inset sheen (epoxy feel), rounded-3xl cards.  
**Frames:** arched frame for hero art (`frame-arch`).  
**Buttons:** pill `btn btn-primary` (ink fill) / `btn btn-line` (outline).  
**Motion:** light rise staggers on hero.  
**Feeling:** fresh, quiet, not corporate.

---

## 5. Catalog — 8 mock works (replace at full launch)

Images on live site (download these):

- https://granite-coral-yarrow-crisp.grok.me/works/crane-first-light.jpg  
- https://granite-coral-yarrow-crisp.grok.me/works/lotus-gate.jpg  
- https://granite-coral-yarrow-crisp.grok.me/works/morning-current.jpg  
- https://granite-coral-yarrow-crisp.grok.me/works/bamboo-veil.jpg  
- https://granite-coral-yarrow-crisp.grok.me/works/twin-carp.jpg  
- https://granite-coral-yarrow-crisp.grok.me/works/hearth-orchard.jpg  
- https://granite-coral-yarrow-crisp.grok.me/works/mountain-quiet.jpg  
- https://granite-coral-yarrow-crisp.grok.me/works/phoenix-dew.jpg  

| slug | Title (EN / 中) | Notes from live site |
|------|-----------------|----------------------|
| `crane-first-light` | Crane at First Light / 曉鶴 | Centerpiece; crane in shallow water |
| `lotus-gate` | Lotus Gate / 蓮門 | Water · Entry; beginning; moonstone + aquamarine |
| `morning-current` | Morning Current | Three koi |
| `bamboo-veil` | Bamboo Veil / 竹霾 | Wood · Study |
| `twin-carp` | Twin Carp / 雙鯉 | Water · Study; abundance as circuit |
| `hearth-orchard` | Hearth Orchard | Persimmons and plum |
| `mountain-quiet` | Mountain Quiet | Earth; low, never over pillows |
| `phoenix-dew` | Phoenix Dew / 鳳露 | Fire · Living; commission variation |

**Per work fields (model):**  
`slug, title, titleZh, excerpt, element, room/direction, intention, availability (original|commission), medium, year, scale options, gemstones[], placementNote, image, published, archived, sortOrder`

**Availability labels:** “Original in the studio” / “Commission a variation”.

**Scales (chips):**  
- Scroll — desk / narrow hall / bedside — ~40×60 cm  
- Panel — one wall in a city flat — ~60×90 cm  
- Hanging — quiet center of a room — ~80×120 cm  

All artwork treated as **mock data** so it can be deleted at full launch.

---

(Full original handoff continues in workspace attachments/STAR_SEED_ART_HANDOFF.md)
