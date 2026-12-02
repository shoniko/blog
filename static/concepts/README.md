# Concept prototypes (not production)

Three ambitious homepage + post treatments for review. Pure static HTML/CSS/JS under this folder — Hugo copies them to `/concepts/` when building, but **production (`master`) is unchanged until something is chosen and integrated**.

| ID | Idea | Signature effect |
|----|------|------------------|
| `c1/` | Architectural plan sheet | SVG walls stroke in; posts are rooms; pan/zoom; hover dimensions |
| `c2/` | Glyph field | Canvas letters scatter then settle into the title on scroll |
| `c3/` | World-model field | WebGL shader hashed from page text; cursor + scroll reshape isolines |

Open `index.html` locally or visit `/concepts/` on a build of this branch.

Accessibility: each effect respects `prefers-reduced-motion` (instant walls / real HTML title / still gradient).
