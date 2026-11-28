# The Nolo Mahj Club — website

Static site for Kendria Driver's mahjong lessons, parties and play in Nolensville, TN.
Built by Couture House Co. No build step: open in Cursor, push to GitHub, deploy on Netlify.

## Structure

```
index.html          the whole site (one scrolling page)
thanks.html         where the booking form lands after submit
404.html            not-found page
css/styles.css      design system, layout, custom scrollbar, responsive rules
js/tiles.js         draws every mahjong tile as SVG (Dots, Bams, Craks, Winds, Dragons, Flower, Joker, face-down)
js/events.js        EDIT THIS to change the Events section
js/main.js          quiz, tile explorer, booking prefill, GSAP scroll motion, the Charleston animation
js/vendor/          GSAP 3 + ScrollTrigger (self-hosted)
assets/fonts/       Fraunces, Manrope, Cinzel (self-hosted woff2)
assets/img/         logo badge, iris (Flower tile art), favicons, og-image.jpg
netlify.toml        caching + security headers
robots.txt, sitemap.xml
```

## Common edits

- **Events:** `js/events.js`. Past dates move to "Recently at the table" automatically. Weekly events use `weekly: true` + `until`.
- **Prices / packages:** the six `<article class="exp-card">` blocks in `index.html`, plus the `makesOffer` prices in the JSON-LD at the top.
- **Quiz results text:** `RESULTS` in `js/main.js`.
- **Tile explorer text:** `EXPLORER` in `js/main.js`.
- **Any tile anywhere:** `<span class="tile" data-tile="CODE"></span>`. Codes: `d1`–`d9`, `b1`–`b9`, `c1`–`c9`, `wN wE wS wW`, `red green soap`, `f` (flower), `j` (joker), `back`.

## Booking form (Netlify Forms)

The form is named `booking` and is detected automatically on deploy. After the first deploy:
Netlify > Site > Forms > booking > Form notifications > add Kendria's email (and an SMS/Slack hook if wanted).
A honeypot field (`company`) blocks basic spam.

## Domain & link previews (automatic)

The site never hardcodes its address. `index.html`, `sitemap.xml` and `robots.txt` use the placeholder `__SITE_URL__`,
and the Netlify build step (`scripts/set-site-url.sh`, run from `netlify.toml`) swaps in the real address on every deploy:
- production: `$URL`, which is the custom domain once one is added, otherwise the `.netlify.app` address
- deploy previews / branch deploys: their own address

So the link-preview card (`assets/img/og-image.jpg`, 1200x630) always points at the live site. Deploy from GitHub
(Netlify > Import from Git) so the build step runs. A plain drag-and-drop deploy skips it.

To change the card: edit `_og-card.html`, open it locally, screenshot at 1200x630 and save over `assets/img/og-image.jpg`,
then bump `?v=2` to `?v=3` in index.html so apps fetch the new image instead of a cached one.

## Before launch (needs Kendria)

1. Portrait of Kendria for the About section (currently shows the logo badge). Look for the `REPLACE` comment in index.html.
2. Confirm prices: $50 Beginner Lesson, $40 Mamas & Minis, "from $50/guest" private parties, custom for the rest.
3. Confirm policies the copy implies: host plays free with 8+ guests, travel area (Williamson County + South Nashville), lessons paid in advance.
4. Approve the About bio (drafted in her voice from her Instagram) and the pull quote (adapted from her own caption).
5. Real event dates for the next Beginner Lesson, Mamas & Minis, and New Card Night (April 2027).
6. Permission to name The Regal Room, StillWater Nolensville, the Nolensville Food Pantry and Staci Irwin / Modern Woodmen.
7. Event photos (optional gallery), testimonials (only real ones, with permission), and the email address for form notifications.
8. Ideally a vector (SVG) redraw of the logo for perfectly crisp edges.
