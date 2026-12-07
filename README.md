# CST — Ādas novecošanās

Standalone Latvian informational page, rebuilt as a static preview for later integration into cst.lv.

## Run locally

Open `index.html`, or serve the folder using `python -m http.server 8000` and visit `http://localhost:8000`.
No npm packages, external fonts, API keys, or build step are needed.

## Deploy (GitHub Pages)

1. Create a new empty public GitHub repository, e.g. `cst-antiaging`.
2. Upload the contents of this folder (including `assets/`) to the root of `main`.
3. Open Settings → Pages → Build and deployment → Deploy from a branch → `main` → `/ (root)` → Save.
4. Open the published address shown by GitHub.

## Structure

- `index.html` — semantic Latvian content and sections.
- `assets/styles.css` — responsive layout and central design tokens.
- `assets/main.js` — progressive enhancement for navigation and procedure filtering.
- `assets/skin.svg` — original schematic, not a medical illustration.

## Integration / review

- Preview palette, typography, and temporary abstract brand mark are provisional: the CST site's actual stylesheet was not available during the remake. Replace the mark with an approved logo and adjust CSS variables against the live parent site. When embedding within CST, reuse the parent navigation/footer rather than duplicate them; scope styles to the page container if sharing styles with other pages.
- UTF-8, lang=lv, system fonts, explicit light color scheme, and no external fonts. An extension that forcibly overrides page styles may still cause rendering differences.
- Contact address and email updated as requested; phone retained from the original.
- Content is a condensed, neutral rewrite of the prototype. Procedure categories are by method type rather than cosmetic goals; unreferenced numerical claims, recovery estimates and evidence ratings were not carried over. Before official publication, the project lead should approve scientific statements and add citations to original studies, check terminology and approve any restored claims.
- Reference prototype: https://23dp2gzlot.github.io/antiaging-site/
- CST website: https://www.cst.lv/
- Patent: https://research.rtu.lv/lv/publications/pa%C5%86%C4%93miens-dz%C4%ABvu-neiez%C4%ABm%C4%93tu-%C5%A1%C5%ABnu-identific%C4%93%C5%A1anai-un-%C5%A1%C4%B7iro%C5%A1anai-p%C4%93c-2/
