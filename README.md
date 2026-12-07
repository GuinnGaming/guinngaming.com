# GuinnGaming website

Plain HTML + CSS for the GuinnGaming studio site. No build step, no cookies, analytics or trackers, and no JavaScript
(except the tiny redirect scripts on the old Fill The Void / Pocket Munch addresses).

**2026-11 redesign:** all pages use `assets/css/site.css` (dark ink + violet glow, lime for buttons and status,
per-game accent colours). Fonts are self-hosted in `assets/fonts/` (Bricolage Grotesque for headings, Inter for
text, both SIL OFL 1.1, licence files alongside), so the site makes no third-party requests. The mobile menu is a
plain `<details>` element. On privacy and Terms pages, only the header/footer changed: the `<main>` legal text
is byte-for-byte what it was. `assets/css/style.css` is the old stylesheet, kept for `_template/` only.

## What's here

| Path | Page |
|---|---|
| `index.html` | Studio home: hero, **Our games** grid with Download now buttons, News, Merch, Studio/Contact |
| `news/index.html` | Studio news (real updates only; add new posts at the top) |
| `dent-collector/index.html` | Dent Collector: Space Shooter game page (live on Google Play) |
| `void-chomp/index.html` | Void Chomp: Hole Game page (live on Google Play) |
| `void-chomp/privacy/index.html` | Void Chomp privacy policy (the URL to give Play Console) |
| `dent-collector/privacy/index.html` | Dent Collector privacy policy (the URL to give Play Console for that game) |
| `squishy/index.html` | Squishy: Full of Snacks game page |
| `squishy/privacy/index.html` | Squishy: Full of Snacks privacy policy (the URL to give Play Console for that game) |
| `pocket-munch/privacy/index.html` | Redirect + note: Pocket Munch was renamed Squishy: Full of Snacks; forwards to `/squishy/privacy/` |
| `terms/index.html` | Studio Terms of Service (the URL to give Play Console for the trader / app content declaration) |
| `store/index.html` | Merch Store tab: links out to the Fourthwall shop (guinngaming-shop.fourthwall.com); no JS, no embeds, no trackers |
| `404.html` | Not-found page (GitHub Pages serves it automatically) |
| `assets/css/site.css` | Shared styles for every page (2026-11 redesign) |
| `assets/css/style.css` | Old stylesheet, used only by `_template/` |
| `assets/fonts/` | Self-hosted WOFF2 fonts + OFL licences |
| `assets/img/` | Favicon, touch icon, game icons |
| `void-chomp/img/` | Void Chomp screenshots (WebP, from the current Google Play build) |
| `dent-collector/img/` | Dent Collector screenshots (WebP, landscape) |
| `assets/css/squishy-status.css` | **One-line switch** for Squishy: "Coming soon" vs "Download now" (see below) |
| `squishy/img/` | Squishy icon, key art and screenshots (WebP) |
| `_template/game/` | Copy-me template for a new game page + privacy policy |

## Publishing (GitHub Pages)

- Repo: `GuinnGaming/guinngaming.com`, published from branch `main`, folder `/` (root).
- Custom domain: `guinngaming.com` (set by the `CNAME` file). DNS is managed at Porkbun.
- Void Chomp privacy policy (the URL for Play Console): `https://guinngaming.com/void-chomp/privacy/`
- Dent Collector privacy policy (the URL for that game's Play Console listing): `https://guinngaming.com/dent-collector/privacy/`
- Squishy: Full of Snacks game page: `https://guinngaming.com/squishy/`
- Squishy: Full of Snacks privacy policy (the URL for that game's Play Console listing): `https://guinngaming.com/squishy/privacy/` (the old `/pocket-munch/privacy/` URL forwards there)
- Terms of Service (the URL for Play Console): `https://guinngaming.com/terms/`
- Pushing to `main` republishes the site automatically.

Notes:
- **Old addresses:** the game was renamed from Fill The Void to Void Chomp: Hole Lotta Snacks, and its pages
  moved from `/fill-the-void/` to `/void-chomp/`. `fill-the-void/index.html` and
  `fill-the-void/privacy/index.html` are tiny redirect pages (meta refresh + canonical + JS) so old links keep
  working. GitHub Pages has no server-side redirects (`_redirects` files are ignored), so keep these files.
- `.nojekyll` is present, so files are served exactly as committed (including `_template/` and this
  README). `robots.txt` asks search engines to skip them.
- `404.html` uses root paths (`/...`), which is correct for a custom-domain site.

## Adding a new game

Each game gets a card on the home page, its own page at `/<game-slug>/`, and its own privacy policy at
`/<game-slug>/privacy/` (each Play listing needs its own policy URL). Existing URLs never move, so links
already in Play Console keep working.

1. **Copy the template:** copy `_template/game/` to a new folder named after the game, lowercase with
   dashes, e.g. `cp -r _template/game space-snacks`.
2. **Fill in the page:** in `space-snacks/index.html` replace every ALL-CAPS placeholder (GAME NAME,
   GAME TAGLINE, ONE-LINE PITCH, feature headings, alt text). Copy or delete feature blocks as needed.
3. **Add screenshots:** put WebP images in `space-snacks/img/` (about 540x960 for phone shots, quality
   ~78, under ~80 KB each) and swap them in for `img/placeholder.svg`. Delete `placeholder.svg` when done.
   Quick conversion: `cwebp -q 78 -resize 540 960 in.png -o img/shot-1.webp`
   (or Python Pillow: `Image.open(p).resize((540,960)).save(out, 'WEBP', quality=78)`).
4. **Write its privacy policy:** edit `space-snacks/privacy/index.html`. Start from the Void Chomp
   policy and change anything that differs (ad SDKs, purchases, age rating, date).
5. **Add the card:** in `index.html`, copy the `<article class="card game-card">` block between the
   `GAME CARD` comments, paste it at the top of the grid (newest first), and change the image, icon,
   name, one-line pitch, badge text and link. Badge options: `Coming to Android`,
   `Join the test`, `Get it on Google Play`.
6. Optionally add the game to the footer links, then commit and push.

## Play links and the Squishy launch switch

- Void Chomp (`com.guinngaming.voidchomp`) and Dent Collector (`com.guinngaming.spaceshooter`) are live: every game card and page has a
  "Download now" button plus the official Get it on Google Play badge linking to
  `https://play.google.com/store/apps/details?id=<package>`.
- Squishy (`com.guinngaming.squishy`) has the same buttons already wired to its Play URL, but hidden. Right now the page shows a disabled
  "Coming soon" button. **When Squishy is live on Google Play**, open `assets/css/squishy-status.css` and replace the one rule line
  `.sq-live{display:none!important}` with `.sq-soon{display:none!important}`. That flips every Squishy label, button and badge on the
  whole site (home, Squishy page, other game pages, news) from "Coming soon" to "Download now / Available now". Then commit and push.
- Screenshots on the game pages are the uncaptioned frames behind the approved Google Play store screenshots. Refresh them (and the
  1024x500 feature graphics) whenever the Play listing changes.

## Still to fill in

- Postal address in the policy contact section, if required.
- Social links in the footers once the accounts exist.
- Trailer embed on the game page (optional).
