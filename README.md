# Seoul City

A small English-language magazine about Korean beauty, home and pantry products, published
from Seoul for readers shopping from the US and elsewhere. Published as a static site with
GitHub Pages — no build step, no framework, no tracker.

**Live site:** https://leehee-dotcom.github.io/morangie/

---

## What is in here

```
index.html                 Home page: hero, category filter, post cards
posts/
  lazy-korean-pantry-staples.html   Post 01 — K-Food (the first article)
  three-step-bathroom-shelf.html    Post 02 — K-Beauty (three-step routine)
  korean-cup-noodles-ranked.html    Post 03 — K-Food (cup noodles, ranked 1–8)
  korean-snacks-ranked.html         Post 04 — K-Food (convenience-store snacks, ranked 1–8)
  elixir-era-korean-drinks.html     Post 05 — K-Food (Elixir Era botanical drinks, 5 picks)
  pixiedusted-korean-glow-beauty.html  Post 06 — K-Beauty (Pixiedusted glow picks, 5 products)
  slumber-squads-korean-night-ritual.html  Post 07 — K-Beauty (Slumber Squads overnight picks, 5 products + 3-second quick-pick cards)
about.html                 About & Disclosure (FTC affiliate disclosure, privacy)
feed.xml                   RSS 2.0 feed
sitemap.xml                Sitemap for search engines
robots.txt                 Crawl rules + sitemap pointer
assets/css/style.css       The whole design (warm ivory editorial theme, responsive)
assets/js/config.js        ★ the only file to edit for affiliate links
assets/js/site.js          Builds product links from config.js + powers the category filter
assets/img/                OpenGraph cards (1200×630)
.nojekyll                  Tells GitHub Pages to serve files as-is
```

Plain HTML/CSS/JS. Nothing to compile: what is in the repository is what GitHub Pages serves.

## Turning on affiliate links (one place, once)

Open `assets/js/config.js`:

| Field | What goes in it |
| --- | --- |
| `affiliates.amazon.tag` | Your Amazon Associates tracking ID, e.g. `seoulgirlsedit-20` |
| `affiliates.yesstyle.linkTemplate` | Your YesStyle affiliate link, with `{query}` where the search term belongs |
| `affiliates.oliveyoung.linkTemplate` | Your Olive Young Global partner link, same `{query}` placeholder |
| `products.<key>.asin` | Optional: an exact Amazon ASIN per product (otherwise a search link is used) |

Every "Check price" button on the site is an `<a data-product="…">` element. `site.js` reads
`config.js` at page load and writes the final URL, adding `?tag=` for Amazon and your template
for the others. Paste a code and every existing and future post picks it up — nothing else to
change. Each button gets `rel="sponsored nofollow noopener"` and opens in a new tab.

Where a retailer has no template yet, that product's button falls back to an Amazon search, so
the site never shows a dead link.

## Publishing a new post

1. Duplicate `posts/lazy-korean-pantry-staples.html` and rename it, e.g. `posts/weeknight-skincare.html`.
2. Change: `<title>`, `meta description`, `canonical`, the `og:*` and `twitter:*` values, the
   `BlogPosting` JSON-LD block, the kicker, title, dek and date.
3. Keep the disclosure as the first element inside `<article class="post">`: one quiet grey line
   (`<p class="disclosure">`), above the first paragraph. No box, no tint — it has to be readable
   without shouting over the writing. Every post with affiliate links carries it.
4. Product buttons: `<a class="buy" data-product="buldak-carbonara" href="…">Check price on Amazon</a>`,
   and add that product's key to `products` in `config.js` if it is new.
5. Add a card for it on `index.html` (`data-category="beauty|living|food"`).
6. Copy the post's furniture: the sticky **jump bar** (`<div class="qjump">` with one chip per
   section), the **Korean phrase** block (`<aside class="kphrase">`, placed between the
   `.post-head` block and `.post-hero` — one phrase tied to the post's subject: the word in
   Hangul with `lang="ko"`, its romanisation, the English meaning, and a line on when it is
   actually said), the **Where to buy** recap (`#where-to-buy`), the **Quick answers** section
   with a matching `FAQPage` JSON-LD block in `<head>`, the **Read next** card pointing at the
   previous post, and the **Save this edit** row (Pinterest pin link + `data-copy-link` button).
   Every post (Post 01–07) carries the **Quick Pick in 3 Seconds** comparison cards
   (`<section class="quickpick">`, anchor `#quick-pick`, first chip in the jump bar): one row
   per product with the reader's need, the product name, two advantage chips, one caution chip
   and a direct Amazon button — placed right after the disclosure line, before the intro, so a
   reader can choose without reading. The **Read next** cards carry a "⏱ Quick pick in 3
   seconds" badge.
7. Add the URL to `sitemap.xml` and an `<item>` to `feed.xml`.
8. Commit and push to `main`. GitHub Pages republishes within a minute or two.

## GitHub Pages settings

Settings → Pages → Source: **Deploy from a branch**, Branch: `main`, folder: `/ (root)`.

The project-site address is `https://leehee-dotcom.github.io/morangie/`. All internal
links are relative, so the site works at that subpath and would also work at a custom domain
without changes. If a custom domain is added later, update the absolute URLs in the canonical,
OpenGraph, sitemap and feed files (search for `leehee-dotcom.github.io`).

## House rules for this site

- **No personal information, ever.** No real name, email address, phone number, home address or
  photo of the author appears anywhere in this repository — only the publication name
  "Seoul City" and the city, Seoul. Keep it that way when adding posts.
- Honest reviews only: write about products actually used; say so when something was gifted or
  sponsored; do not invent star ratings.
- Disclose affiliate links at the top of every monetised post (FTC 16 CFR Part 255).
- Every post opens with one Korean phrase a reader can use that week, not a textbook word:
  pick the expression a local would actually say in the situation the post is about.
- Korean text carries `lang="ko"` on every element that wraps it, so screen readers and search
  engines read it as Korean; the display face comes from `--korean` in `style.css`.

## Preview locally

```
python3 -m http.server 8000
# then open http://localhost:8000
```

## Image credits

Post 02 photographs are stock photos used under the Pexels License (free for commercial use, no attribution required): Pexels #7303862 by Cup of Couple (hero), #7281282 by kaboompics (cleanser), #6663469 by Arina Krasnikova (sunscreen).

Post 03 photographs are stock photos used under the Pexels License (free for commercial use, no attribution required): Pexels #32196404 (hero, ramyeon with metal chopsticks), #35064871 (shin-bowl topping shot), #29514695 (Ottogi Jin Ramen cup), #28947809 (Samyang cup).

Post 04 photographs: Pexels License photos #36220303 by Alec Adriano (hero, Korean market snack shelves), #4964099 by kaboompics (corn chips), #13060679 by Srattha Nualsate (ridged potato chips), #5848620 by Polina Tankilevitch (prawn crackers), #35974876 by Szymon Shields (cream puffs); and Wikimedia Commons File:Pepero Almond Sticks (cropped).jpg by Evan-Amos, CC0 (Pepero Almond).

Post 05 photographs are stock photos used under the Pexels License (free for commercial use, no attribution required): Pexels #8329246 by Anna Pou (hero, glass teapot with herbs and honey), #10526110 by Ron Lach (peach drink), #6588622 by ROMAN ODINTSOV (citrus preserve jars), #7138775 by Julia Filirovska (blossom tea), #6569021 by Eva Bronzini (roasted grain tea), #8679376 by Timur Weber (pomegranate juice).

Post 06 visuals are original editorial images generated for Seoul City (AI-generated with the workspace `images` tool, December 2026; hero, No.01 and No.03 refreshed with a new Korean model portrait set on 2026-12-23) — there are no stock-photo IDs: hero (natural daylight Korean glass-skin portrait beside a sheer-curtain window), No.01 (sheer warm nude-beige lip serum glaze close-up), No.02 (muted rosy-pink shimmer lip tint swatch on cream ceramic), No.03 (champagne-opal sparkle on the centre of the eyelid), No.04 (pearlescent primer swatch with violet-gold sheen), No.05 (golden-amber serum drop from a glass dropper onto the back of a hand). The OG card (`assets/img/og-post-pixiedusted.png`) is built from the hero.

Post 07 visuals are original editorial images generated for Seoul City (AI-generated with the workspace `images` tool, 2026-12-21; hero and the four face close-ups refreshed with a new Korean model portrait set on 2026-12-23) — there are no stock-photo IDs: hero (a Korean woman in cream cotton pajamas on an ivory linen bed beside a sunlit sheer-curtain window, holding a ceramic mug), No.01 (AESTURA-inspired rich white barrier cream patted onto a cheek), No.02 (translucent hydrogel sheet mask on a cream linen pillow), No.03 (a thin glossy peel-off film lifted from the cheek and jawline), No.04 (pale aqua gel sleeping mask swirl on a cream ceramic dish beside a glass of water and chamomile), No.05 (close-up of relaxed, rosy-berry glossy lips on a linen pillow). The OG card (`assets/img/og-post-slumber-squads.png`) is built from the hero. All six image files are AI-generated styling visuals, not photographs of the actual product packaging.
