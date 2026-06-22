# Friends Corner — Website

A premium one‑page responsive website for the Friends Corner Indian food trailer in Feltham, UK.

Built with vanilla **HTML, CSS & JavaScript** — no build step, deploy anywhere.

---

## Run locally

```bash
# From this folder
python -m http.server 8765
# then open http://localhost:8765
```

Or just double‑click `index.html` (the Google Map iframe and Instagram tiles require a server to work properly though).

---

## File structure

```
friends-corner/
├── index.html      # All markup, SEO meta, LocalBusiness schema
├── style.css       # Design system, layout, animations, responsive rules
├── script.js       # Nav, mobile menu, scroll reveal, form validation
└── README.md
```

---

## Quick customisation

### Swap the WhatsApp number
Search/replace `447448599125` across `index.html` (8 occurrences).

### Swap the address
The address appears in:
- The `Restaurant` schema (top of `index.html`)
- The Visit Us section
- The footer
- The Google Maps iframe URL — replace the `q=` parameter with your encoded address

### Swap the Instagram handle
Search/replace `friends_corner_friends` and its display form `@friends_corner_friends`.

### Replace placeholder photos
All photos load from Unsplash URLs (`https://images.unsplash.com/photo-...`). Replace each `<img src="...">` and `background-image: url(...)` with paths to your own photos. Recommended:
- **Hero**: 1800×1200 minimum, JPEG, ~200KB
- **Gallery**: 900×1200 (tall), 900×900 (square), 1400×900 (wide)
- **Instagram tiles**: 600×600 square

### Wire up the contact form
Currently the form shows a success message but doesn't send anywhere. Add a backend in one of two ways:

**Option A — Formspree** (easiest, free tier):
```html
<form ... action="https://formspree.io/f/YOUR_ID" method="POST">
```
Then remove the `e.preventDefault()` line in `script.js`.

**Option B — Netlify Forms** (if hosting on Netlify):
Add `netlify` attribute:
```html
<form ... netlify>
```

---

## Deploy

Drag the folder onto **Netlify Drop**, **Vercel**, **Cloudflare Pages**, or push to a `gh-pages` branch. No configuration needed.

For Vercel CLI:
```bash
npx vercel
```

---

## Performance

- All images use `loading="lazy"` except the hero
- Fonts preconnected and `display=swap`
- No JS frameworks, ~3 KB JS gzipped
- Inline SVG icons (no icon-font dependency)
- CSS uses modern logical properties + container‑aware `clamp()` typography

Run Lighthouse against your deployed URL — should score 95+ across the board with proper image optimisation.

---

## Design tokens

Colour palette and type system live at the top of `style.css` (`:root` block).

- **Deep banana‑leaf green** `#1a3d2e` — primary brand, headings, Visit Us BG
- **Brass gold** `#c9a961` — accents, italic emphasis, hover states
- **Warm cream** `#fefcf7` — page background, premium feel
- **Subtle aubergine** `#5c3a5c` — review quote marks, restrained accent

Fonts (loaded from Google Fonts):
- **Fraunces** — display (variable, optical‑sized for crispness at small + warmth at large)
- **Manrope** — body
- **Caveat** — handwritten notes ("pro tip: come hungry, leave happy")

---

## Accessibility

- Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `footer`)
- Skip‑to‑content link
- Proper heading hierarchy (single `h1`)
- ARIA labels on icon‑only buttons and mobile menu toggle
- `aria-invalid` on form errors
- Reduced‑motion media query disables animations
- Colour contrast meets WCAG AA on all body text

---

## SEO included out of the box

- Title + meta description
- Canonical URL (update to your real domain)
- Open Graph + Twitter Card tags
- LocalBusiness / Restaurant JSON‑LD schema with hours, address, geo coords
- Semantic markup throughout
