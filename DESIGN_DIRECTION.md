# PIXOXIQ — Creative Direction (Phase 1)

Reference principles studied (CRED / Awwwards / CSSDA / FWA winners across industries):
one ownable idea executed everywhere · typography as the primary visual asset ·
restraint in colour, richness in surface · motion that carries meaning ·
every section art-directed individually, never a repeated card template.

## 1. Creative concept — "THE SIGNAL PATH"

PIXOXIQ's real business is transformation: an idea enters, a finished product
leaves. The entire site is art-directed as that journey — a **signal travelling
along a circuit trace**, from blueprint outline to physical reality.

Ownable graphic device: a hairline **circuit trace** with 45° bends, square pads
and via nodes. It appears as the hero's connective tissue, section dividers,
progress indicators and hover underlines. It is engineering drawn as editorial
graphics — the reason it exists is the brand itself, not decoration.

## 2. Visual identity

- Premium charcoal-green canvas (never pitch black): `#151A16` base,
  `#202720` secondary, `#29322B` elevated, `#303A32` card.
- One signature green `#80B918` used as an *accent signal* — traces, nodes,
  numerals, key words. Light green `#A3CF62` for emphasis, deep green
  `#304638` for atmosphere. No neon washes, no green backgrounds.
- Surface rhythm: dark canvas → elevated editorial bands → full-bleed imagery →
  typographic white-space sections. Hairline borders, square corners
  (radius 2px), precision over softness.

## 3. Typography

- **Manrope 800 uppercase, tight tracking** — monumental display statements
  (hero, footer wordmark, phase numerals).
- **Instrument Serif (italic)** — the editorial voice: warmth and intelligence
  against the engineering grotesque (section headings, pull lines, numerals).
- **Inter** — quiet, readable body and UI.
- Deliberate scale jumps: 11px letterspaced kickers ↔ clamp() display up to
  ~9rem. Line breaks are designed, not wrapped. No two adjacent sections share
  the same heading treatment.

## 4. Hero — one memorable moment

Full-width stacked monument:

    BEYOND IDEAS.      ← hairline outline (the blueprint state)
    ──⌁──⌁──⌁──        ← live circuit trace draws itself between the lines
    INTO REALITY.      ← solid, "REALITY" filled with macro PCB photography

The trace animates from outline word to solid word on load; a signal pulse
travels it. The transformation *is* the brand statement. Supporting copy,
credentials rail, cinematic R&D image band and an editorial stats rule follow.
No left-text/right-stock-image split, no random 3D objects.

## 5. Signature interaction — "The Assembly Line" (Process)

A scroll-driven sticky experience: the left rail pins with the current phase
numeral, name and a filling trace progress line while the four phases
(Discover → Engineer → Brand → Launch, all 12 real steps) scroll past on the
right. The phase visual crossfades blueprint → imagery as you progress.
Built with framer-motion `useScroll` (already a dependency — no GSAP added).
Mobile: pinned rail becomes a compact sticky progress header; no scroll
hijacking. `prefers-reduced-motion`: fully static, all content visible.

## 6. Services — an index, not a card grid

Two lead services stay editorial (image-led, asymmetric). The remaining ten
become a **capability ledger**: full-width numbered rows, large display titles;
on desktop a floating photo preview follows the pointer with spring smoothing;
rows draw a green trace underline on hover. Mobile: compact rows with
thumbnails. All admin-managed content, links and fallbacks preserved.

## 7. Imagery

Verified Unsplash CDN photography (all IDs checked HTTP 200): macro PCBs,
components, prototyping, packaging, logistics. Local optimised webp renditions
as fallbacks. `pioengineering` blocked at the media layer for every content
source. No portraits, no handshakes, no fabricated facilities.

## 8. Motion grammar

One easing curve everywhere (`[0.22, 1, 0.36, 1]`), staggered line-mask
reveals for display type, trace draw-ons, image scale-settle. Entrances only —
no looping backgrounds, no parallax stacks, no cursor tricks. Everything
respects reduced motion.

## 9. Section numbering system

Every homepage section carries a stage marker (`01 / HOME … 08 / CONTACT`)
on a hairline rule — the site reads as one continuous production line.

## 10. Non-negotiables preserved

All routes, API hooks, auth gating, admin content, forms, careers, newsletter,
chatbot, cookie consent untouched. No backend changes. No new dependencies.
