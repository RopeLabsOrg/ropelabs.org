# ropelabs.org — Design System (local mirror)

Synced from `../DESIGN.md` (rope-sites umbrella) on 2026-12-26.

If tokens need to change, edit the umbrella `../DESIGN.md` first, then re-sync
here and update the sync date above. See `../docs/ecosystem-palette.md` for
why copy-paste beats a shared package at this stage.

---

Shared across the rope-sites design system. The full site list and the
reference implementation live in the umbrella repo — see `../DESIGN.md`.

**Palette philosophy:** Japanese craft references — not fetish cliché. Sumi
(墨) is calligraphy ink. Kinari (生成り) is unbleached cotton/paper. The accent is
the brown of the rope in our own logo.

## Two visual families

| Family                   | Accent                   |
| ------------------------ | ------------------------ |
| Tsuri Neko               | kuwairo `#785337`        |
| **RopeLabs (this repo)** | **rope brown `#623b20`** |

RopeLabs shares anchors (page, ink, link) with the other family and shifts
only the accent. It was matcha until 2026-12-26. Per-site assignments live in
the umbrella repo.

## Tokens

```css
:root {
  --color-page: #f7f3ea; /* kinari — unbleached cream */
  --color-surface: rgba(255, 255, 255, 0.92);
  --color-surface-strong: #ffffff;
  --color-text: #1a2332; /* sumi — near-black indigo */
  --color-muted: #5a6372; /* WCAG AA on kinari (4.5:1+) */
  --color-border: rgba(26, 35, 50, 0.14);
  --color-primary: #623b20; /* rope brown, from the logo */
  --color-primary-hover: #4a2c17;
  --color-secondary: #2c4a6b; /* aizome — indigo (links) */
  --color-highlight: #623b20;
  --color-danger: #8a2a2a;
  --color-focus: #2c4a6b;
}

body {
  background: radial-gradient(circle at top, #fbf8f0 0%, var(--color-page) 60%);
  color: var(--color-text);
}

a {
  color: var(--color-secondary);
}
a:hover {
  color: var(--color-primary);
}

:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}
```

**Contrast verified:** body text ~15:1, muted ~5.8:1, rope brown ~8.8:1
(white on it ~9.7:1). All pass WCAG AA.

**PR rule:** no raw hex in templates. Every new color references a token.

## Page pieces

Pages are plain text on the kinari page, without cards apart from the
navigation box. These are the only decorations, all styled in `scripts/site.css`:

- **Notice:** the one solid block, white on rope brown at 20px radius. The
  homepage uses it for the current event and an event page for its facts
  (when, where, who to call, sessions). One per page. Leave it out when
  nothing is on.
- **Rope rule:** a 12px twisted strand under the header and above the footer.
- **Heading emoji:** hangs in the left margin on desktop and sits inline on a
  phone. Headings are the only place for emoji.
- **Sessions:** workshops as rows, each a title, then day and time in rope
  brown, then the room.
- **Places:** rope spaces grouped by country, then city, with the city in rope
  brown on the left (above on a phone). Links to every country sit on top, and
  a country with more than eight places also links to its cities. These links
  stay plain and underlined, a level below the navigation box. On desktop
  the block runs 6rem past the text measure so most descriptions fit on one
  line.
- **Navigation box:** one link per row with hairlines between, on a box of rope
  brown at 9% with 20px corners. A right arrow opens another page, a down arrow
  goes further down this one. It has two uses:
  - **On this page:** the section links on long guides, switched on with
    `toc: true` in the front matter.
  - **Main pages:** under the homepage header, each with a few words on what it
    is for. The list is in `scripts/homepage-template.html`.

## Surfaces

- **Card:** `bg: var(--color-surface); border: 1px solid var(--color-border);
border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.08);
backdrop-filter: blur(6px); padding: 2rem;`
- **Card (photography):** use `--color-surface-strong: #ffffff` when a
  photo's contrast is at risk against kinari.
- **Button:** `border-radius: 14px; padding: 0.75rem 1rem;` hover lifts
  `translateY(-1px)`. Respect `prefers-reduced-motion`.

## Typography

- **Family:** `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`
- **Scale:** h1 2rem, h2 1.5rem, h3 1.15rem, body 1.0625rem (1.125rem
  from 768px)
- **Leading:** 1.65
- **Wrapping:** body text uses `text-wrap: pretty`, so lines fill the measure
  and the odd short last line is fine. `balance` is for headings only: on body
  text it breaks every line early. Start a new paragraph rather than a hard
  line break.

## Spacing & layout

- 8px grid
- Text measure 59ch (about 670px and 77 characters a line on desktop; keep
  the average under 80), plus a left margin on desktop for the heading emoji

## Voice rules

**Do:**

- Dry, concrete, Belgian/British understatement
- Specific: "Workshop runs two days. You bring rope, we bring a lesson plan."

**Don't:**

- Emoji outside headings, exclamation marks, chatbot-tone
- Testimonial widgets, rating stars
- Hero carousels
- AI-default combos (`bg-white shadow-md rounded-lg text-gray-900`)

## Iconography

- **Library:** Heroicons outline
- **Color:** `var(--color-text)` by default; `var(--color-primary)` on CTAs
- Do not mix icon families

## Accessibility baseline

- Tap targets ≥ 44×44px
- Focus ring via `--color-focus`, visible on all interactive elements
- `prefers-reduced-motion: reduce` disables hover lifts and transitions
- `prefers-reduced-transparency: reduce` swaps `--color-surface` to
  `--color-surface-strong`
- Alt text describes the thing, not "photo of thing"

## This site's accent

| Site                         | Primary                  | Register                     |
| ---------------------------- | ------------------------ | ---------------------------- |
| **ropelabs.org (this repo)** | **rope brown `#623b20`** | **Teaching (international)** |

Accents for the other sites, and the full strong/loose-link model, live in
the umbrella repo — see `../DESIGN.md` and `../docs/ecosystem.md`.
