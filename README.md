# TechGeek.cards

Animated digital greeting cards by z4nta0, a full stack web developer. Every card is hand-coded and plays right in the browser: pick one from the Gallery, add a name to the cards that take one, and send the link.

Live at [techgeek.cards](https://techgeek.cards/).

It's one of three sister sites that share a design so they read as one family, and its footer links to the other two. The shared design (the tokens, fonts, base styles, bar, footer, and mark) lives in the [techgeek-design](https://github.com/z4nta0/techgeek-design) package, which each site installs:

- **[techgeek.dev](https://techgeek.dev/)**: z4nta0's developer portfolio.
- **[techgeek.support](https://techgeek.support/)**: tech support help and articles.
- **[techgeek.cards](https://techgeek.cards/)**: these greeting cards.

## Stack

- **Node.js** 22.22 or newer (React Router 8 requires it)
- **Vite 8** dev server / bundler
- **React 19** + **TypeScript 6**
- **React Router 8** (Home, Gallery, About, and Contact, a page for each card, and a 404 page for every other path)
- **GSAP** for the cards' animation
- **techgeek-design**, the family's shared design package, installed from GitHub at a tagged release
- **ESLint 9** with typescript-eslint, and **Playwright** with axe-core for the test suites
- Deployed on **Netlify**, which serves `index.html` for every path (`public/_redirects`), sends the security headers in `public/_headers`, and handles the contact form through Netlify Forms

## Getting started

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Checks

```bash
npm run lint       # ESLint across the repo
npm run typecheck  # TypeScript across src/, the configs, tests/, and the design/ scripts
```

## Tests

```bash
npm test                    # every suite
npm run test:accessibility  # axe-core plus scripted keyboard, naming, reflow, and motion checks
npm run test:interaction    # how the site behaves when used, such as page navigation and scroll position, the skip link, the phone menu, the contact form, and every link and button's hover, press, and focus feedback
npm run test:rendering      # full-page screenshots of each page state against approved baselines
npm run test:responsive     # every page and the phone menu from 320 to 1,920px: no sideways scroll, spill, or overlap, every card grid's rows, and every paragraph within its measure
npm run test:security       # the security headers, the catch-all redirect, the unlisted cards' noindex, no secrets in the build, the dependency audit, and, in the browser, the content security policy, new tab links, and names shown as text
npm run test:seo            # titles, descriptions, canonical links, robots, link previews, structured data, icons, robots.txt, and the sitemap, for every page and card
```

Each suite runs in Chromium, Firefox, and WebKit against its own dev server on port 5195, and the checks that read what ships use a preview of a fresh build on port 5205, so a dev server already running on 5173 is left alone. The security checks that read files (the headers, the build output, and the audit) run in Chromium only, since they don't change with the browser. The states the suites visit are every page and the 404 page at phone and desktop widths, each card, the open phone menu, and the share dialog open on the Gallery, for both the birthday card and a card that can be signed, while the accessibility, interaction, and security suites also visit the states a control leads to, such as the Gallery's filtered and empty results and the contact form's results. Reports land in `tests/output/` (git-ignored); `npx playwright show-report tests/output/report` opens the HTML report. The rendering suite's approved screenshots live in `tests/rendering/baselines/` and match to the pixel, so after a change meant to alter how a page looks, review the diff in the report, then run `npm run test:rendering -- --update-snapshots` and commit the new baselines with the change. Chromium and WebKit capture with the faint confetti circuit pattern hidden, since they draw it slightly differently from run to run; Firefox still checks it. The baselines were captured on Linux, and font rendering differs between systems, so on macOS or Windows refresh them locally before relying on the comparison. If a browser is missing, `npx playwright install chromium firefox webkit` installs all three.

Every card, the unlisted pranks included, is among the shared states at phone and desktop widths, opened at its finished scene under reduced motion, so the accessibility, rendering, feedback, and security suites visit it; the responsive suite measures it across its 14 widths, and the SEO and skip link checks open each card's page once.

## Build

```bash
npm run build
npm run preview
```

## Images

The card images, the icons, and the one card font that's trimmed are rendered by scripts, so they can be rebuilt whenever something changes:

```bash
npm run images     # encodes the originals in design/images/originals/ as WebP where the site imports them
npm run og-images  # captures the link preview images: the site's card from design/og-image/card.html and each card's finished screen
npm run icons      # copies the design package's favicon.svg into public/ and renders favicon.ico, the PNG icons, and the Apple touch icon from it
npm run fonts      # pins the Turkeys Away card's Fraunces files to the axes and weights the card uses, from the Fontsource package
```

The originals in `design/images/originals/` are large and kept out of git, so a fresh checkout needs the original files before `npm run images` can run.

## Adding a card

1. Give the card its own folder, `src/cards/<card-name>/`, holding its component, its CSS module, any script only it uses, its illustrations, and its fonts as Latin WOFF2 files. `src/cards/christmas/` is the pattern to follow; a Mother's or Father's Day style card is just a record handed to `src/ui/family-card.tsx`.
2. Add the originals of its illustrations and its preview (`preview-image.png`) to a folder of its own, `design/images/originals/<card-name>-card/`, list them in `design/images/render.mts`, and run `npm run images`. The preview lands in `src/assets/`, since the Gallery and Home show it too, as four copies (400, 640, 800, and 1,200px wide), so each screen downloads one that fits it. A Family card's photos each get an 800px copy and an upright cut the same way, which its engine picks between by screen.
3. Give it a row in `CAR_DAT_ARR` in `src/ui/card-data.ts` (its title, occasion, holiday, descriptions, and address) and its loader and preview in the lookups in `src/ui/cards.ts`, then run `npm run og-images` for its link preview. If its folder isn't named after its address, add it to `CAR_DIR_OBJ` in `vite.config.ts`, so its page can load its code early. If the first thing it shows is a large image, give its address a row in `PRE_IMA_OBJ` there too, so its page starts loading that image early. The row makes its tile, its page, and its share dialog; nothing else needs a route.
4. Add its address to `public/sitemap.xml`, its row to the SEO suite's page list, its desktop and phone states to `tests/support/states.ts`, and its case to the two responsive suites, then run the tests and approve its new screenshots. The responsive suite's image check fails if a new card puts a lazy-loaded tile in view as the Gallery opens; raise the Gallery's eager-loading cutoff in `src/pages/gallery/gallery.tsx` when it does.

## Project structure

```
src/
├── assets/            Card previews, illustrations, and fonts
├── cards/             The cards themselves, each in its own folder (christmas/, mothers-day/, ...) and loaded only when its page opens
├── pages/
│   ├── home/          Home page and its .module.css
│   ├── gallery/       Gallery page and its .module.css
│   ├── about/         About page and its .module.css
│   ├── contact/       Contact page and its .module.css
│   ├── card/          The page every card plays in, with its floating bar
│   └── not-found/     The 404 page every unknown path shows, with its .module.css
├── ui/                What more than one page or card uses, such as family-card.tsx, the engine the three Family cards share
├── styles/            styles.css: this site's berry color, ease-in-out curve, and layout values, loaded after the design package's stylesheets
├── utils/             Helpers any card can use: the reduced-motion check, the easing tokens, and the design scale's steps for GSAP timelines, and a random value between two bounds, plus the two the split-out pages and cards load through: one that lets a loaded file render without waiting, and one that reloads the site once when a file has gone
├── app.tsx            Root component and the route table
└── main.tsx           Entry point
public/                Files served at fixed addresses: the icons, robots.txt, sitemap.xml, Netlify's _headers and _redirects, and the link preview images: the site's own og-image-2.png and each card's in social/
tests/
├── accessibility/     axe-core scan and scripted checks
├── interaction/       behavior checks, such as navigation, the phone menu, and hover, press, and focus feedback
├── rendering/         screenshot comparisons, their baselines/, and the stylesheet that hides the background pattern
├── responsive/        layout checks across screen widths
├── security/          header, build, dependency, and content security policy checks
├── seo/               head tags, structured data, icon, and crawler file checks
├── support/           the page states the suites visit and the helpers they share
└── playwright.config.ts

design/                Source artwork and the scripts that render it, not served
├── icons/             render.mts, which builds the icon set in public/ (npm run icons)
├── fonts/             render.mts, which pins the Turkeys Away card's Fraunces files (npm run fonts)
├── og-image/          card.html and render.mts, which capture the link preview images (npm run og-images)
└── images/            render.mts, which builds the card images (npm run images)
```

## Design notes

- **Theme:** "Confetti Circuit": circuit traces that end in bursts of confetti, joining the family's technical side to this site's celebrating one, with a little stationery borrowed in: card previews in perforated postage-stamp frames, heroes ending in a stamp's scalloped edge, an open envelope on Home with cards fanning out of it, and a postcard banner.
- **Type pairing:** The family's three self-hosted fonts from the design package: Syne for headings, body text, and the wordmark, DM Mono for labels and buttons, and Lora's italic for the phone menu's tagline. Each card brings its own fonts to match its theme.
- **Palette:** The family's warm ivory page (`#F5F0E8`), deep ink (`#1A1A2E`), bright orange (`#F26419`), and soft blue (`#7DB9D8`), plus one color of this site's own, a berry pink (`#E64E82`), used only for confetti, dots, stamps, and labels, never for buttons or links. Text in those hues reads darker shades of each so it meets contrast. Occasions take one color each: orange for Birthday, berry for Family, and blue for Holiday.
- **Scale:** Every size, from type to spacing to motion, is a step on one scale built from the plastic ratio (about 1.32) on an 11px base, and layout widths grow with the screen between fixed bounds.
- **Motion:** Each page fades up into place, Home's cards rise out of their envelope one after another and fan wider on hover, and confetti pops in around them. Links, buttons, and tiles respond to hover, press, and keyboard focus with a color shift, a small lift or press-in, and a focus ring that eases in, and the share dialog pops in over a dimmed page. All of it turns off when a visitor's system asks for reduced motion, leaving only the instant color and position changes.

## Sharing a card

Every card opens full screen at its own address (`/happy-birthday`), with a small floating bar to go home, see more cards, replay the card from the start, or share it. Sharing opens a dialog that copies the card's link or opens the phone's share sheet, and for a card that takes a name, adds it to the link (`/happy-birthday?name=Sam`), which the card reads as it opens. A card that can be signed, such as Merry Christmas, also takes the sender's name (`/merry-christmas?name=Sam&from=Alex`). The Merry Christmas card is the snowy scene alone; its full version, which opens on a fake hacked screen first, is unlisted at `/merry-christmas-prank`. A card can also be shared straight from its tile on Home or in the Gallery.

## Unlisted cards

These cards have their own pages but stay out of the Gallery, Home, and search results (they carry `noindex` and aren't in the sitemap), so they're reached only by their links. Any new unlisted card gets an address ending in `-prank`.

- **Christmas Prank** (`/merry-christmas-prank`): the full Christmas card, which opens on a fake hacked screen that glitches into the snowy Merry Christmas scene. Made for the maker's family, it's signed From, Mr. Awesome unless the link says otherwise.
- **Father's Day Special** (`/fathers-day-prank`): a playful Father's Day card for a dad with a wild side, made for the maker's own father.

## Search and the contact form

Home, the Gallery, About, Contact, and every listed card are indexed, each with its own title, description, and canonical link, while the 404 page and any unlisted card carry `noindex`. The structured data describes the site as z4nta0's, the same person TechGeek.dev describes. `index.html` carries the Home page's title and description, since link checkers and many crawlers read it without running the site's script, and every card gets its own copy of it at build time, so each card's link shows that card's own title, description, and preview image.

The contact form posts to Netlify Forms: a hidden copy of the form in `index.html` registers its fields, and Netlify emails each submission to the address set in its dashboard, with the visitor's email as the reply-to.

## Support

If this project is useful to you, you can support its development with a tip
on Ko-fi. It's never required, and always appreciated.

[![Support me on Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/techgeekdev)

## License

Source available under the [PolyForm Noncommercial License 1.0.0](LICENSE.md):
free to use, copy, and change for any noncommercial purpose. The written
content, images, and TechGeek name and marks aren't covered, and remain all
rights reserved.
