# Project CLAUDE.md: tech-geek-cards

z4nta0's digital greeting card site (React, Vite, React Router), live on
Netlify at https://techgeek.cards/ since 2026-10-16, with its contact form
confirmed working by the user. Every rule in the user-level CLAUDE.md
applies here; this file records only what's specific to this project.
TechGeek.dev (`../tech-geek-dev`) is the closest worked example and the source
of this project's configs, and the shared design comes from
`techgeek-design` (`../techgeek-design`, installed from its `v0.7.2` tag,
moved from `v0.1.0` on 2026-10-17 for the bar's clearance for scrolled-to
links, top and bottom, and its menu up to 1,024px, then to `v0.7.1` on
2026-11-10, in the audit, for the bar's skip link, the scroll hook restoring
back, forward, and reload positions itself, the phone menu closing on any
of its links' clicks, modified and middle clicks included, named easing on
every transition, and the "(opens in a new tab)" note on its profile links,
then to `v0.7.2` on 2026-11-14 for the brand link closing the phone menu on
a modified or middle click too).

## Main content and skip link
Decided 2026-11-10, in the audit. Every page opens with a skip link, reading
"Skip to main content", that focuses `<main id='main'>`, whose plain click
leaves no hash in the address.
- **Site pages**: the main content is everything between the bar and the
  footer, the `<main>` in `app.tsx` holding whichever page shows. The skip
  link comes from the shared bar in techgeek-design.
- **Card pages**: the main content is the card. A card's page has no site
  bar, so `pages/card/card.tsx` renders its own skip link, styled like the
  bar's (an orange button above the screen that slides down when focused),
  and its own `<main>` around the playing card, leaving the floating bar and
  the share dialog outside it. The skip link sits at layer 1, above the
  card's fixed root and level with the floating bar at the bottom edge.

## Section links
Decided 2026-11-13, in the audit. The site has one section link: Home's
hero "How It Works" button, whose `href` is `/#how-it-works` and which leads
to the steps section (`id='how-it-works'`). It goes through the shared
helper in `ui/section-link.ts` (`modCliFun`, `useSecLinFun`, `useSecCliFun`,
adapted from hair-designs'), whose `modCliFun` the card page's skip link
shares. Home's hash arrival effect jumps to the element a hash names once
the fonts load, the page's entrance animation has ended, and the window's
load event has fired, then two more frames, since a jump made while the page
was still rising landed about 25px short in Chromium, and one made while its
images were still arriving was moved back 3px by Firefox's scroll anchoring
as the layout took them in, in about one load in thirteen at 1,440px (found
2026-11-25; the anchoring moved the scroll position, not the page's layout,
turning it off removed the miss, and waiting only for the images to decode
still missed 12 times in 160 where this wait missed none).
- **Where it differs from the user-level rule**: the hash is cleared with
  `history.replaceState( history.state, '', path + query )` rather than the
  router's `navigate( { hash : '' }, { replace : true } )`, since the design
  package's scroll hook answers every router PUSH or REPLACE without a hash by
  jumping to the top, which would undo the arrival. Keeping `history.state`
  keeps React Router's key and index, and the router sees no navigation.
  tonys-toppers' hook reads a `cleBoo` state flag for this case, which
  techgeek-design could adopt in a later release, letting this site go back
  to the router.
- **The effect is keyed on the whole location**, not just its `hash` as the
  user-level rule has it: after `history.replaceState` clears the address,
  the router still holds the old hash, so a second arrival with the same hash
  would otherwise be missed.
- **A hash naming nothing on the page** is left in the address as it came.

## Origin and sibling sites
Decided 2026-10-12, recorded 2026-10-14. TechGeek.support
(`../tech-geek-support`) once held the portfolio, the support articles, and
the greeting cards on one site. It's splitting into three sister sites that
share one design: techgeek.dev (the portfolio, done), techgeek.cards (this
project), and techgeek.support (converted last). The Cards page, every card,
their assets, and the image render script were copied from
`../tech-geek-support` on 2026-10-14.
- **No redirects** from the old techgeek.support card addresses
  (`/happybirthdaycard` and the like), decided by the user 2026-10-14: those
  links weren't live long or used much, so they aren't worth the complexity.

## Kind of site
Decided by the user 2026-10-14. z4nta0's real site, indexed with normal SEO
(never the demo treatment). It showcases the cards z4nta0 has made and lets
anyone share one; some cards take a recipient's name (Happy Birthday, both
Christmas cards, and Turkeys Away, through `?name=`), and some a sender's
(the Christmas cards, through `?from=`, marked `froBoo` in the catalog, which
adds a second field to the share dialog).
- **Pages**: Home (an introduction and a few cards picked at random), Gallery
  (search and an occasion filter), About (who TechGeek is and the sister
  sites), Contact (contact@techgeek.cards, through Netlify Forms as on
  TechGeek.dev), a 404, and one page per card at its own address
  (`/happy-birthday`), which plays the card full screen with a small floating
  bar instead of the site's bar and footer.
- **The floating bar** (decided by the user 2026-10-14): the mark and
  wordmark (home), More cards, Replay, and Share, the same on every card. At
  640px and below the wordmark is visually hidden, still naming the link, and
  the mark stands alone (decided by the user 2026-10-15), since the full bar,
  about 459px wide, overflowed a phone's screen. Replay remounts the
  card through a key, so every card restarts from its first frame the same
  way without code of its own; the cards' own Replay and Toggle Fullscreen
  buttons were removed.
- **Unlisted cards end in `-prank`** (decided by the user 2026-10-15): a
  card kept off the Gallery and Home, reached only by its own link, gets an
  address ending in `-prank`, so every unlisted card is named the same way,
  and the README's Unlisted cards section lists each one. One based on a
  listed card takes that card's address plus `-prank` (decided by the user
  2026-10-16): `/merry-christmas-prank`, `/fathers-day-prank`.
- **The special Father's Day card** (`/fathers-day-prank`) stays unlisted,
  since the user made it for their own father (decided 2026-10-14).
- **The Christmas cards** (decided by the user 2026-10-15): one component, two
  catalog rows. The listed Merry Christmas card (`/merry-christmas`) is the
  snowy scene alone, signed From Tech Geek unless `?from=` says otherwise;
  the full prank (`/merry-christmas-prank`), a fake hack before the snowy
  scene, made for the user's family, stays unlisted and keeps its From Mr.
  Awesome default.
- **Structured data**: a `WebSite` for this domain whose author is the same
  `Person` TechGeek.dev describes (`https://techgeek.dev/#person`), with the
  GitHub and LinkedIn profiles the footer links to and no email, since this
  site's address isn't TechGeek.dev's.
- **Search**: the home title is "Animated Digital Greeting Cards to Send |
  TechGeek.cards" (lengthened past 50 characters for the raw-page check), and
  each card has its own search description (`seaStr`, 120 to 125
  characters, decided 2026-10-17 since preview checkers flag anything
  shorter). Unlisted cards carry noindex and no canonical link, and stay
  out of the sitemap.
- **Search engines**: the user submitted the sitemap to Google Search
  Console and Bing Webmaster Tools on 2026-10-16, after the site went live.
- **Link previews**: every card gets its own preview image and tags (decided
  by the user 2026-10-14), built 2026-10-16 as a page per card rather than a
  prerender. The build writes a copy of index.html per card (`<address>.html`)
  with its title, description, address, and image, adds a rewrite rule per
  card ahead of the catch-all in `_redirects`, and a noindex header for each
  unlisted card in `_headers`; the dev server serves the same per-card tags.
  The plain card data lives in `ui/card-data.ts`, which the build reads, and
  `ui/cards.ts` adds each card's component and tile preview. The site's
  preview is `public/og-image-2.png`, from `design/og-image/card.html`; each
  card's is its finished screen in `public/social/`, under the file name its
  catalog row's `socStr` gives; both come from `npm run og-images`. Every
  other page shares Home's preview. The tile previews render at 1200x675,
  about twice their largest display size.
- **Tile previews in view load at once** (decided by the user 2026-11-14, in
  the audit): anything in view as a page opens is never lazy. Measured in all
  three engines, the Gallery's first three rows of three can be in view (a
  portrait 1080 by 1920 monitor shows its third row), and Home's featured row,
  about 1,450px down, shows on that monitor too, so the Gallery's first nine
  tiles and all of Home's load eagerly and later tiles stay lazy.
  `tests/responsive/images.spec.ts` checks Home and the Gallery at five screen
  sizes for any lazy image in view; raise the Gallery's cutoff in
  `pages/gallery/gallery.tsx` if a layout change puts a later row in view.
  **Rerun it whenever a card is added** (decided by the user 2026-11-14,
  with more cards coming): with seven cards the check can't yet see a tenth
  tile, so each new card is the first chance to find another row in view,
  and the cutoff is raised to match before the card ships.
- **Link preview images** (decided by the user 2026-11-14, in the audit):
  every preview was rerendered and renamed with a `-2`, since apps cache
  previews. A card's main line is shrunk in the capture to fit the center
  630px square some apps crop to (the three Family greetings and
  Thanksgiving's heading). A card ships as a PNG when that's under 300 KB
  (Fourth of July and Halloween) and as a JPEG otherwise, at the lowest
  quality that showed no difference at 3x zoom, recorded in the script's
  `JPE_QUA_OBJ` (Birthday at 80, the rest at 70); the script fails when a
  file name's format disagrees with the size.
- **Ko-fi** (decided by the user 2026-11-01, following TechGeek.dev and
  TechGeek.support): the README ends with the shared Support section, and
  About closes with a white Support My Work band below the family section,
  its "Buy Me a Coffee" button opening https://ko-fi.com/techgeekdev in a new
  tab from `TIP_URL_STR` in `pages/about/about.tsx`. Its wording follows the
  siblings', said for this site: every card is free to send and always will
  be, and a tip is never expected. `tests/interaction/ko-fi.spec.ts` checks
  the link.
- **License** (decided by the user 2026-11-01, per the user-level Licenses
  rule): the code is source available under the PolyForm Noncommercial
  License 1.0.0 in `LICENSE.md`, whose note keeps the written content,
  images, and TechGeek name and marks all rights reserved, so the site never
  calls its code open source.
- **Voice**: page copy speaks as z4nta0 in the first person ("I build..."),
  as TechGeek.dev does; search descriptions name z4nta0 in the third person.
- **Curly quotes and apostrophes everywhere** (switched over whole
  2026-12-30): a link preview checker stopped reading Up Past Midnight's
  description at the straight apostrophe in "he'll" and called it 69
  characters long. All of the site's copy now uses the curly marks and the
  single ellipsis, the catalog, the raw pages, and `llms.txt` included, every
  font on the site has them, and the SEO suite fails a preview tag holding a
  straight quote. The Gallery's search treats every kind of apostrophe alike,
  so "mother's day" finds its card however it's typed.
- **Page names and control case** (decided by the user 2026-11-13, in the
  audit): page copy capitalizes the Gallery wherever it names the page ("a
  card in the Gallery"), eyebrows included. Buttons, including those styled
  as buttons, are written in Title Case ("Browse the Gallery", "Show All
  Cards"), and text links in sentence case ("See all cards", "More cards").

## Hosting and DNS
Set up with the user 2026-10-16, following TechGeek.dev's steps (see its
CLAUDE.md, "Putting a new TechGeek domain behind Cloudflare"). techgeek.cards
is registered at name.com and uses Cloudflare's nameservers (corey and
khloe), on the Free plan, in front of Netlify.
- **Records**: `@` and `www` are proxied CNAMEs to
  `tech-geek-cards.netlify.app` (Cloudflare flattens the one on the bare
  domain), replacing the fixed A addresses Netlify's zone had. Titan's two MX
  records (priorities 10 and 20, as they were), SPF, the `titan1._domainkey`
  DKIM key, the Google Search Console verification, and a new DMARC record
  (`p=none`, reports to contact@techgeek.cards) are DNS only.
- **Settings**: SSL/TLS Full (strict), Automatic HTTPS Rewrites on, Always Use
  HTTPS and HSTS off, and a minimum of TLS 1.2.
- **DNSSEC** (turned on with the user 2026-10-16, for techgeek.dev and
  easemylife.app the same day): Cloudflare signs the zone, and its DS record
  (key tag 2371, algorithm 13, digest type 2) is entered at name.com, with
  Max Sig Life left blank. A domain's old Netlify DNS zone has to be deleted
  before DNSSEC goes on, since Netlify's nameservers keep answering unsigned
  for resolvers that still remember them. Before ever moving the domain off
  Cloudflare, turn DNSSEC off there and remove the DS record at name.com, then
  wait a day before changing nameservers.
- **Redirects and HSTS come from Netlify, not Cloudflare**: Netlify sends
  `http` to `https` and `www` to the bare domain, and `public/_headers` sends
  HSTS and every other security header, including the unlisted cards'
  noindex. Cloudflare passes all of it through.
- **Checked through Cloudflare** on the day: every page and card page, the
  redirects, every security header, the unlisted cards' noindex, a card
  page's head tags, the crawler files, icons, and preview images, the mail
  and verification records, and that TLS 1.0 and 1.1 are refused.
- **Netlify's DNS zone** was deleted the same day, ahead of DNSSEC. Netlify
  still issues the site's own certificate, which Full (strict) requires:
  check the project's Domain management, HTTPS section after its first
  renewal without the zone (about mid-December 2026; the current one runs to
  January 14, 2027), and if renewal fails, set `@` and `www` to DNS only for
  a few minutes, renew, and proxy them again.

## Theme
Decided by the user 2026-10-14: "Confetti Circuit" (the second of three
suggested directions) with the card stacks and envelopes borrowed from the
first ("Paper & Pixels"). Playful and celebratory, but clean and tech-y, on
the family's fonts and colors.
- **Motif**: circuit traces that end in confetti (`ui/confetti-circuit.tsx`),
  previews in postage-stamp frames cut with a perforation mask, tiles tipped
  a degree and a half, hero bottoms cut in scallops, and Home's envelope with
  cards fanning out of it.
- **Colors**: the family's palette, plus one role this site adds, the berry
  accent family: `--act-mai-col` (#E64E82, lightened from #E2457A so ink text
  on it reaches 4.69:1), `--act-dar-col` (its text shade), and
  `--act-tin-col` (#FAD3E0). Berry is for confetti, dots, stamps, eyebrows,
  and the Family occasion, never buttons or links, which stay orange.
- **Fonts**: the family's three, none added, since each card brings its own.
- **Occasions**: Birthday (orange), Family (berry: Mother's and Father's
  Day), and Holiday (blue: Fourth of July, Halloween, Thanksgiving, Festivus,
  and Christmas).
- **Sports occasion** (added 2026-12-06 with the Border War 2026 card,
  confirmed by the user the same day): a fourth occasion, Sports, whose tag
  is green, the color of a playing field, from the success role's tint and
  dark shades (`--suc-tin-col` #CFF3DC and `--suc-dar-col` #0F6B36), which
  this site fills in `styles.css` since the design package leaves them empty.
- **Holiday filters** (decided by the user 2026-11-14): besides the three
  occasions, the Gallery's filter offers each holiday on its own, in the order
  they fall in the year: New Year (added by the user 2026-12-30), Fourth of
  July, Halloween, Thanksgiving, Festivus
  (added by the user 2026-12-18, since more Festivus cards may follow in later
  years), and Christmas. A Holiday card names its holiday in its catalog row's `holStr`, so
  it shows under both Holiday and its holiday, and the search matches the
  holiday's name. Valentine's Day joins the list, right after New Year, once
  there's a Valentine's card.
- **Motion token**: `--mot-ino-eas` (in-out, the quint curve matching GSAP's
  `power4.inOut`), decided by the user 2026-10-15 for this site only, since
  it's far more animated than its siblings. It sits in `styles.css`'s Motion
  Tokens, not the design package.
- **Horizontal layout**: TechGeek.dev's (the horizontal rhythm, the same
  content cap, gutter, and hero gap), kept by the user 2026-10-14 after
  looking at the initial version; its responsiveness tested by hand by the
  user on 2026-10-16.
- **Settled in the audit** (decided by the user 2026-11-12): the visually
  hidden technique keeps its literal 1px width and height and its -1px
  margin, since they're part of the technique rather than sizes or spacing.

## The Turkeys Away card
Planned and decided with the user 2026-11-14, built on the `thanksgiving-card`
branch. A second Thanksgiving card at `/turkeys-away`, listed under Holiday and
Thanksgiving, themed on WKRP in Cincinnati's "Turkeys Away" episode: a 70s
newscast in pixel art (the user's direction D, B's 70s print look with C's
"LIVE" tag, see-through bulletin, and boxed quote). It takes a recipient's name
and no sender.
- **A fan's tribute, not the show's art** (decided by the user): the WKRP
  lettering is our own, set in Fraunces in the show's chunky 70s style, never
  the show's logo, and the station manager is drawn as a type (a balding man
  in a three-piece suit, hand raised) rather than a likeness of the actor.
  The lettering reads "WKRP" alone (decided by the user 2026-11-25, dropping
  an "in Cincinnati" script and its Yellowtail font), since the plaque and
  shirt the card is based on say only "WKRP". The episode's lines are quoted as said: "For those of you who just tuned in,
  the Pinedale Shopping Mall has just been BOMBED with live turkeys." (Johnny
  Fever's; "Mall", not the "Shopping Center" the show says once, and no "Film
  at 11"), "Oh, the humanity!", and "As God is my witness, I thought turkeys
  could fly."
- **Pixel art in code**: `pixel-art.ts` writes each sprite as rows of color
  keys (the station manager is built from rectangles), and `pixel-scene.ts`
  draws both scenes on one canvas, a scene pixel per canvas pixel scaled up
  without blur. The scene runs on the GSAP timeline's clock and steps a
  seeded motion in fixed slices, keeping taps as events, so any moment can be
  rebuilt exactly; its colors are the card's `--tur-*-col` tokens.
- **Layouts by shape** (decided by the user): a box wider than tall takes the
  wide composition, any other the tall one, each stretched along one side to
  fill the screen exactly, and turning a phone rebuilds the current moment in
  the new layout. The lettering is sized from the screen box's shorter side,
  each size a core design number power times `1cqmin`, with its own sizes and
  places when the box stands upright.
- **The TV set** (decided by the user): the wood-grain set with rabbit ears
  shows only at 1,024px wide and 640px tall and above; anywhere smaller the
  scene fills the card. On a landscape screen below 1,024px wide and 640px
  tall (a phone held sideways), the screen ends above the floating bar, which
  would otherwise cover the lot and crowd the bulletin.
- **Fonts trimmed by script**: Fraunces's full Fontsource files carry every
  axis, about 105 to 150 KB each, so `npm run fonts` (`design/fonts/
  render.mts`, using `subset-font` and the `@fontsource-variable/fraunces`
  package) pins its softness, optical size, and wonkiness, narrows its
  weights, and keeps every character Fontsource covers, about 25 to 40 KB a
  file. Pixelify Sans is copied from Fontsource as usual.
- **The heading fades its opacity only**, so "Merry Thanksgiving" stays in the
  page from the start as the card's `h1`; the rest of the lettering fades in
  and out with GSAP's autoAlpha.
- **The tap hint** (decided by the user 2026-11-19): a Base Plus 9 step after
  the quote has typed, a pixel pointing hand rises in, taps, and fades, and
  its tap drops a turkey like a real one. It repeats every Base Plus 13 step
  (about 6.1 seconds) at a random spot inside a 15% margin from each edge
  until the visitor's first tap, and each of its turkeys fades out three
  cycles after its tap, so no more than three stay. Each spot is seeded by
  its cycle and kept as a share of the screen, so a rebuilt moment or a
  turned phone puts it back in place. It's drawn on the canvas, so it never
  shows under reduced motion, where taps do nothing.
- **Previews**: the tile preview is the finished studio captured full screen
  at 1,920 by 1,080, and the link preview `public/social/turkeys-away-2.png`
  ships as a PNG (about 69 KB), renamed with a `-2` when the script was
  dropped, since apps cache previews. The link preview script now also moves a main
  line set to one side into the center square, which only this card's
  greeting needs.
- **Tests**: the card's states are desktop (in the set), phone, and a phone
  held sideways (844 by 390), and `tests/interaction/turkeys.spec.ts` checks
  a tap drops a turkey (none under reduced motion), the tap hint drops one
  with no tap and none after one, a turn mid-play switches
  the layout without restarting, the set's size limits, and the sideways
  screen clearing the bar.

## The Border War 2026 card
Planned and decided with the user 2026-12-06, the day of the game, built on
the `ku-mu-card` branch. A one-time card at `/border-war-2026` for the 2026
Kansas and Missouri basketball game, titled "Border War 2026" (the user's
choice over "KU vs. MU 2026"), listed under Sports. It takes no recipient and
no sender, and shows this one game's real result only.
- **The scene**: a cartoon boxing match in SVG under a scoreboard reading KU
  and MU. A blue and crimson bird stands for KU and a gold and black tiger
  for MU, in side profile with gloves up. The scoreboard steps through the
  game's scores, and with each step the two trade punches; at the final the
  winner raises both gloves and the loser sags with a crossed-out eye under
  circling stars and swirls.
- **The mascots** (decided by the user 2026-12-06): drawn close to the
  schools' own, altered only slightly so they aren't exact copies, since the
  site is for fun and makes no money. The user accepts full responsibility
  for any claim, and if one comes, the art is changed at once and this route
  isn't taken again. The drawings are our own, in the schools' colors, with
  no school logo or lettering.
- **One list drives the fight**: `GAM_STE_ARR` in
  `cards/border-war-2026/border-war-2026-card.tsx` holds the score at each
  moment the scoreboard shows. In each step, the side that scored fewer
  points since the row before jabs first, then takes the other's heavy punch
  and gains its next blemish (a black eye, a bandage, then a lump; both sides
  when they scored the same), and the side ahead in the last row wins. The rows
  are the real game's scores, given by the user 2026-12-06: KU 25, MU 14
  partway through the first half, 43 to 34 at halftime, 70 to 51 partway
  through the second half, and a 97 to 64 final, so MU lands the halftime
  punch and KU the other three. Changing them means rebuilding the tile and
  link previews and the card's three screenshots in each engine.
- **The winner's cheer** (asked for by the user 2026-12-06): the card ends
  with the winner's cheer in very big letters over the middle of the screen,
  sized from the screen's shorter side. If KU wins, "Rock Chalk!" grows from
  nothing a word at a time, speeding up until it slams into place, the
  content jolting under each word, and then rumbles without stopping. If MU
  wins, "M-I-Z!" slides in from the right a character at a time, then swells
  and settles over and over, like a chant. Under reduced motion the cheer
  shows whole and still. It's hidden from screen readers, and the visually
  hidden result line ends with it instead.
- **Layout**: the heading and scoreboard sit over a ring that scales to fit
  the height left above the floating bar; on a landscape screen 640px tall
  and 1,024px wide and below, the heading sits beside the scoreboard. The
  winner's line is drawn inside the ring's SVG, over the fighters' heads.
- **Screen readers** hear the heading and one visually hidden line with the
  final score, the winner, and the cheer; the counting scoreboard, the ring,
  and the drawn cheer are hidden from them.
- **Font**: Bangers, Fontsource's Latin file, in the card's folder.
- **Previews**: the link preview is `public/social/border-war-2026.jpg`, a
  JPEG at quality 80 (its PNG was about 349 KB), Birthday's quality taken
  without a lower one having been tried. The tile preview's original is
  captured at 1,024 by 576, at 1.875 times, with the floating bar hidden.
  Both previews show the finished fight without the cheer (decided by the
  user 2026-12-06), which would cover the fighters: the cheer's wrap carries
  `data-preview-hide-layer`, which the link preview script and the tile
  capture hide.
- **Tests**: the card's states are desktop, phone, and a phone held sideways
  (844 by 390). `tests/interaction/border-war.spec.ts` checks the cheer
  arrives at the end of the fight and keeps moving, and shows whole and still
  under reduced motion. The responsive layout check's text spill test now
  skips SVG text, which has no box of its own.

## The Merry Ernest Christmas card
Planned and decided with the user 2026-12-17, built on the
`ernest-christmas-card` branch. A Christmas card at `/merry-ernest-christmas`
in tribute to Ernest Saves Christmas, listed under Holiday and Christmas. It
takes a recipient through `?name=` and a sender through `?from=`.
- **The background is a still from the film** (decided by the user
  2026-12-17, taken as is): Ernest's decorated house, the original
  `ernests-house.jpg` an upscaled copy of the user's smaller
  `ernests-house-small.jpg`. It ships as a full copy (2,737px), a 1,920px
  copy, and an upright 1,104 by 1,472 cut of its middle, picked through
  `ui/upright-screen.ts` (shared with the Family engine) on a screen no wider
  than three quarters of its height, and the card's raw page preloads the
  copy its screen takes.
- **The lettering** (the user's picks from the suggestions): "Merry Ernest
  Christmas", or "Merry Ernest Christmas, [recipient]!" when the link carries
  `?name=` (decided by the user 2026-12-17, in place of a "To" line), then
  "From [sender]" under it only when the link carries `?from=`, stacked in
  the upper left (across the top on an upright screen). Each letter drops in, squashes as it lands, and
  springs back a little crooked, lighting up in the porch's bulb colors with
  a flicker. Set in Lilita One, with its extended Latin file for names.
- **The speech bubble** says Ernest's catch phrase, "Know what I mean,
  Vern?", in Bangers (moved to `src/assets/fonts/`, since Border War 2026
  uses it too). It's a tilted oval with a jagged edge of spikes and a tail
  whose tip sits on the house's doorway, or as near as keeps the bubble on
  screen. It springs out of the tail's tip, its spikes ripple out around the
  edge, its words pop in one at a time, and it keeps a slow wobble.
- **The link preview hides the bubble**: the preview script moves the
  greeting into the center square some apps crop to, where the bubble would
  cover it, so the bubble carries `data-preview-hide-layer`. The Gallery
  tile shows it.

## The Merry Elfmas card
Planned and decided with the user 2026-12-17, built on the `elfmas-card`
branch. A Christmas card at `/merry-elfmas` in tribute to Elf, listed under
Holiday and Christmas. It takes a recipient through `?name=` and a sender
through `?from=`, the same way as the Merry Ernest Christmas card: the name
joins the greeting ("Merry Elfmas, [name]!"), and the "From" line shows only
with a sender. Redrawn in flat shapes on the `elfmas-redraw` branch
(2026-12-19), at the user's request: it was first drawn as a child's crayon
drawing on notebook paper, and everything but the art stayed the same.
- **The scene**: flat SVG shapes (`elf-drawing.ts`), like the other holiday
  cards: a department-store Santa on a gold throne and a big grown-up elf in a
  pointy green hat, on a rug before a pale striped wall. The characters are
  types, not the actors, and the elf's outfit is the site's own: a green tunic
  with a red pointed collar and red and white striped stockings, never the
  film's costume.
- **The order**: the scene pops in a piece at a time, Santa and his throne
  first, then the elf leaning in to sniff him, the two smell lines drifting to
  his nose from then on (added at the user's request 2026-12-19, so the
  finished card keeps moving), never under reduced motion, as
  `tests/interaction/elfmas.spec.ts` checks. The elf's bubble
  springs out of its pointer and his line writes in, "You smell like beef and cheese, not
  Santa. You sit on a throne of lies!"; then the greeting writes in a color
  per letter, each with a small wobble, then the sign-off. Last, the elf's
  face peeks up from the bottom left edge, stops a little past halfway, pops
  up, grins wider, and says "I like to smile. Smiling’s my favorite!", his
  hat's pom-pom bobbing from then on.
- **Fonts**: Mali bold for the lettering, with its extended Latin file for
  names, and Patrick Hand for both bubbles, whose fixed lines need only the
  Latin file.
- **Layouts**: the greeting across the top, the drawing under it, the
  sign-off at the bottom right, and the face at the bottom left with its
  bubble above it. On a phone held sideways (wider than tall, 640px tall and
  1,024px wide and below) the greeting and sign-off stack in a left column
  beside the drawing. On any screen taller than wide, and on a phone held
  sideways, the face's bubble sits in the space to the face's right instead,
  where it covers neither Santa nor the sign-off (decided by the user
  2026-12-17), and the face is a step smaller on an upright screen. The face
  rises from just above the floating bar wherever the bar reaches its corner:
  1,024px wide and below, or no more than 1.2 times as wide as tall.
- **The face's bubble has two pointers** (fixed 2026-12-19, after the user
  found the one pointer aiming past him on a wide screen): `FAC_ABO_ARR`
  points down at his hat where the bubble sits above him, and `FAC_BES_ARR`
  points down and left where it sits beside him. The stylesheet shows the one
  that fits.
- **Bubble shadows are flat shapes**, since WebKit ignores a CSS
  `drop-shadow()` on an SVG group.
- **Previews**: the tile preview is the finished card captured at 1,920 by
  1,080 with no names, and the link preview `public/social/merry-elfmas-2.png`
  ships as a PNG (about 84 KB), renamed with a `-2` for the redraw, since apps
  cache previews, with nothing hidden.

## The Happy Festivus card
Planned and decided with the user 2026-12-18, built on the `festivus-card`
branch. A card at `/happy-festivus` in tribute to Seinfeld's "The Strike",
listed under Holiday and Festivus. It takes a recipient through `?name=` and a
sender through `?from=`.
- **The scene**: a family dining room in flat SVG shapes
  (`dinner-drawing.ts`), after the episode's, with no people: a table laid
  around a sliced meatloaf on lettuce, a window, glass doors, and the bare
  aluminum pole in the left corner, with a glint running down it and no
  tinsel. Everything is sized from the table's height, a share of the screen
  above the floating bar, and the dishes run off the sides of a narrow screen.
- **The bubbles** (the user's lines and order): six round bubbles with no
  pointers, each in a spot of its own on the wall, at most two at a time, a new
  one arriving as the one two before it leaves. Each stays up for a duration
  step per word, set per line in `WOR_STE_ARR`: the slogan's Base Plus 2, Base
  for the two longest (the grievances and the silk sheet), and Base Plus 1 for
  the rest (sped up by the user 2026-12-18). The dishes rattle on "I got a lot
  of problems with you people!" and on "Until you pin me".
- **Names in the lines** (decided by the user 2026-12-18): the recipient
  stands in for Kruger in the silk sheet line and for George in the pin line.
  Without one, neither line names anybody, so both speak to the reader.
- **The greeting**: once the wall clears, the wall fades to a pale cream and
  "Happy Festivus, [name]!" is uncovered in dark holiday green (chosen by the
  user 2026-12-18 over aluminum lettering in a dimmed room), then "From
  [sender]", in the same green, on the cloth in the bottom right corner, beside
  the floating bar, or over the doors just above the table on an upright screen
  (decided by the user 2026-12-18). On a sideways screen 760px wide and below,
  the bar leaves no room beside it, so the line sits just above the bar and the
  cloth runs past the right edge to stay behind it. Under reduced motion the
  card opens on it, and the six lines are left to a visually hidden list, which
  screen readers get either way.
- **Fonts**: Baloo 2 for the bubbles and Bebas Neue for the greeting, each
  with its extended Latin file for names. Fredoka was tried first and dropped,
  since it lacks letters common in names, such as ę and ğ.
- **Previews**: the tile preview is the finished card captured at 1,920 by
  1,080 with no names, and the link preview `public/social/happy-festivus.png`
  ships as a PNG (about 159 KB).
- **Tests**: the card's states are desktop, phone, and a phone held sideways
  (844 by 390), and `tests/interaction/festivus.spec.ts` checks no more than
  two bubbles ever show, every line is said, the wall clears, and the lines
  with and without a name.

## The Merry Christmas Vacation card
Planned and decided with the user 2026-12-18, built on the
`christmas-vacation-card` branch. A card at `/merry-christmas-vacation` in
tribute to Christmas Vacation, listed under Holiday and Christmas. It takes a
recipient through `?name=` and a sender through `?from=`.
- **The scene**: a curtained picture window in flat SVG shapes
  (`window-drawing.ts`), looking out on a snowy street where a generic guest
  (never a likeness of the actor) in a bathrobe empties an old RV into a storm
  drain. The RV stands in for the film still's car (approved by the user), so
  the joke reads without the film.
- **The bubbles** (the user's lines and order): four, at most two at a time,
  with pointers to who says each: the first off to the left of the window, the
  second and fourth off to the right, the third at the guest, who lifts a
  drink with it. No character is named. The last line ends on the recipient's
  name, or without one.
- **Strong language**: the card's Gallery and search descriptions both end
  "Contains strong language." (decided by the user 2026-12-18), and its
  previews show only the ending, which has none.
- **The ending**: the room goes dark, the string of lights around the window
  sputters twice and dies, then blazes on with the greeting, and "From
  [sender]" follows in the bottom right corner, or under the window when the
  screen is no more than 1.2 times as wide as it's tall. The sputters stay
  under three flashes a second. Under reduced motion the card opens lit and
  still.
- **Fonts**: Lobster for the greeting, in the card's folder, and Baloo 2 for
  the bubbles, shared with Happy Festivus in `src/assets/fonts/`.
- **Shared with other cards**: the bubbles' pacing (`ui/speech-bubbles.ts`)
  and the flat shapes (`ui/shape-record.ts`, `ui/shape-list.tsx`) with Happy
  Festivus, and the snow (`ui/snowfall.ts`) with the Christmas cards.
- **Tests**: the card's states are desktop, phone, and a phone held sideways
  (844 by 390), and `tests/interaction/vacation.spec.ts` checks the bubbles,
  the last line with and without a name, the lights, and reduced motion.
- **Previews**: the tile preview is the finished card captured at 1,920 by
  1,080 with no names, and the link preview
  `public/social/merry-christmas-vacation.png` ships as a PNG (about 290 KB).

## The Merry Christmas Story card
Planned and decided with the user 2026-12-18, built on the
`christmas-story-card` branch. A card at `/merry-christmas-story` in tribute
to A Christmas Story, listed under Holiday and Christmas. It takes a recipient
through `?name=` and a sender through `?from=`.
- **The scene**: a living room on Christmas morning in flat SVG shapes
  (`bunny-drawing.ts`), kept simple at the user's request: a tree, a window,
  and a generic boy (never a likeness of the actor) in round glasses and a
  pink bunny suit. Everything is sized from the boy's height, a share of the
  screen above the floating bar.
- **The bubbles** (the user's lines and order): four, with no pointers, at
  most two at a time. The first and third stay left of the boy and the second
  and fourth right, each at a random spot and a slight random tilt picked as
  the card opens, the two on one side never in the same third of it. On an
  upright screen they go over his head. He glances at each line and his blush
  deepens.
- **The little brother's laughs** (agreed with the user 2026-12-18): he's
  never shown, only heard, as lettering with no bubble from the lower left
  corner, five laughs at most. "*snicker*" and "Ha ha ha!" come as the first
  two lines finish, nothing during "He does not!", "HA HA HA!" and "*snort*"
  after the fourth, and one "Hee hee!" once the greeting and the sign-off have
  landed. They never show under reduced motion, and screen readers skip them.
- **The ending**: the greeting hops in a letter at a time, then "From
  [sender]" in the bottom right corner, or under the boy on an upright screen.
- **"From" takes no comma** (decided 2026-12-18): every card signs "From
  [name]", so the Christmas cards lost theirs on this branch. Their link
  previews were renamed with a `-3`, since apps cache previews, and their tile
  preview was captured again.
- **Fonts**: Berkshire Swash for the greeting, in the card's folder; Baloo 2
  for the bubbles and Mali for the laughs, both shared in `src/assets/fonts/`.
- **Tests**: the card's states are desktop, phone, and a phone held sideways
  (844 by 390), and `tests/interaction/story.spec.ts` checks the bubbles'
  count and sides, the laughs, and reduced motion.
- **Previews**: the tile preview is the finished card captured at 1,920 by
  1,080 with no names, and the link preview
  `public/social/merry-christmas-story.png` ships as a PNG (about 80 KB).

## The Merry Grumpmas card
Planned and decided with the user 2026-12-19, built on the `grumpmas-card`
branch. A card at `/merry-grumpmas`, listed under Holiday and Christmas, about
a grouchy monster reading out his packed planner. It takes a recipient through
`?name=` and a sender through `?from=`.
- **An original character**: the idea started from the Grinch, but the
  monster, his den, his planner's entries, and the card's name are the site's
  own, never the film's: plum fur, ram's horns, a striped scarf, an armchair,
  and a twig of a tree. Keep it that way in any later change.
- **The scene**: flat SVG shapes (`grump-drawing.ts`), everything sized from
  the grump's height, a share of the screen above the floating bar. His shaggy
  edges come from `furRecFun`, which rings an ellipse with leaning tufts.
- **The bubbles**: seven spiky ones, at most two at a time, each in a spot of
  its own. All share one outline, `spiPoiFun`'s ring of spikes, stretched to
  the words. The outline is drawn twice, its pointer to the left for a wide
  screen and down for an upright one, where the bubbles sit over his head, and
  the stylesheet shows the one that fits.
- **Upright screens** (fixed 2026-12-19, after the user found pointers aiming
  off a phone's side and bubbles overlapping): two bubbles that show together
  go to the very top and bottom of the room over his head, and he gives up
  height until both fit.
- **The ending**: on the last entry he lowers the planner and grins; as that
  bubble leaves, the tree's bulbs come on one by one, then the greeting drops
  in a letter at a time, then "From [sender]" in the bottom right corner, or
  under him on an upright screen.
- **Fonts**: Titan One for the lettering, in the card's folder with its
  extended Latin file for names, and Bangers for the bubbles, shared in
  `src/assets/fonts/`.
- **Tests**: the card's states are desktop, phone, and a phone held sideways
  (844 by 390), and `tests/interaction/grumpmas.spec.ts` checks the bubbles'
  count, that they clear before the greeting, their gaps and pointers on four
  upright screens, and reduced motion.
- **Previews**: the tile preview is the finished card captured at 1,920 by
  1,080 with no names, and the link preview
  `public/social/merry-grumpmas.png` ships as a PNG (about 79 KB).

## The New Year cards
Planned with the user 2026-12-30: three cards listed under Holiday and New
Year, each built on its own branch: Up Past Midnight, then Midnight Countdown,
then Champagne Toast.
- **The year is worked out, never written in** (decided by the user
  2026-12-30), so a card can be sent every year: `newYeaFun` in `utils/date.ts`
  gives the coming year from December 26 through 31, and the current year the
  rest of the time, by the visitor's own clock. `YEA_TUR_NUM` holds the day.
- **Previews leave the year out** (decided by the user 2026-12-30), since
  they're fixed images: whatever shows the year carries
  `data-preview-hide-layer`, which the link preview script and the tile
  capture hide. Keep a year out of the catalog's descriptions too.

## The Up Past Midnight card
Planned and decided with the user 2026-12-30, built on the
`up-past-midnight-card` branch. A card at `/up-past-midnight` about an owl who
means to stay up until midnight. It takes a recipient through `?name=` and a
sender through `?from=`.
- **The scene**: a living room in flat SVG shapes (`owl-drawing.ts`), with an
  original owl in a party hat on a couch, a grandfather clock, and a window on
  the city. Everything is sized from the owl's height, a share of the screen
  above the floating bar.
- **The order**: five lines in round bubbles, one at a time. He dozes off
  between them with Z's rising, and the clock steps from 11:55 to midnight. As
  it strikes, the room flashes once, fireworks go off in the window, and he
  leaps up; his party horn unrolls with the year on it, then the greeting drops
  in and "From [sender]" follows. The pendulum and the fireworks keep going.
- **The dozes' lengths** (chosen by the user 2026-12-30): about 2.75 seconds
  before "I'm awake!", 2.7 before "Is it midnight yet?", and 3.75 before
  midnight. Each round of Z's lasts exactly until its last Z has faded.
- **Upright screens**: the owl is centered, with the bubbles and the greeting
  over his head, the window behind him, its foot hidden by the couch (asked for
  by the user 2026-12-30), and the clock at the left, since his horn points
  right and would cover it.
- **The window's sill clears the baseboard**, which shares its trim color, by
  the baseboard's own height plus a share of the owl's, since the share alone
  came to almost nothing on a phone held sideways.
- **Fonts**: Grandstander for the lettering, in the card's folder with its
  extended Latin file for names, and Baloo 2 for the bubbles, shared in
  `src/assets/fonts/`.
- **Tests**: the card's states are desktop, phone, and a phone held sideways
  (844 by 390), and `tests/interaction/owl.spec.ts` checks the bubbles, the
  year on both sides of December 26, the pendulum, the upright window, and
  reduced motion.
- **Previews**: the tile preview is the finished card captured at 1,920 by
  1,080 with no names, and the link preview
  `public/social/up-past-midnight.png` ships as a PNG (about 53 KB).

## The Midnight Countdown card
Planned and decided with the user 2026-12-30, built on the
`midnight-countdown-card` branch. A card at `/midnight-countdown` about a ball
drop over a city rooftop. It takes a recipient through `?name=` and a sender
through `?from=`.
- **The scene**: flat SVG shapes (`city-drawing.ts`): a night sky, two rows of
  buildings, and a tower with a ball on a pole, a string of bulbs, four guests
  in party hats, and a rooftop sign showing the year. The tower stands at the
  left on a wide screen, the lettering beside it, and in the middle on an
  upright one, the lettering over it.
- **The order**: a clock counts down from 10, a Base Plus 7 step a beat (about
  1.13 seconds, kept by the user), as the ball slides down and the bulbs go
  out, the guests hopping on the last three. At midnight the clock drops out of
  sight, the sign's digits that change roll over, fireworks and confetti go
  off, the greeting lights up a letter at a time, and "From [sender]" follows.
  The guests and the fireworks keep going. It runs about 16 seconds.
- **The clock is hidden once it has dropped** (found by the user 2026-12-30):
  it drops by the screen's height, so turning a sideways phone upright
  afterward brought it back into view behind the tower.
- **The sign** shows the year before at first and rolls to the card's year. The
  whole sign is left out of the previews.
- **Lettering** has a dark outline, and the still fireworks shown under reduced
  motion are dimmed, so the greeting reads over both.
- **Shared with other cards**: the confetti (`ui/confetti.ts`), which takes its
  color tokens from the card, with Happy Birthday, and the starburst shape
  (`burRecFun` in `ui/shape-record.ts`) with Up Past Midnight.
- **Font**: Limelight, in the card's folder with its extended Latin file for
  names.
- **Tests**: the card's states are desktop, phone, and a phone held sideways
  (844 by 390), and `tests/interaction/countdown.spec.ts` checks the countdown,
  the ball, the clock staying hidden through a turn, the year on both sides of
  December 26 and across a decade, the guests, and reduced motion.
- **Previews**: the tile preview is the finished card captured at 1,920 by
  1,080 with no names, and the link preview
  `public/social/midnight-countdown.png` ships as a PNG (about 154 KB).

## The Champagne Toast card
Planned and decided with the user 2026-12-30, built on the
`champagne-toast-card` branch, and approved as first shown. A card at
`/champagne-toast`, the calm, elegant one of the three. It takes a recipient
through `?name=` and a sender through `?from=`.
- **The order**: "Pop!" springs up as a cork flies across, two flutes glide in
  and clink, their bubbles rise and gather into the year, sparkles burst, the
  greeting is written a word at a time, and "From [sender]" follows, about 13
  seconds in all. The year keeps bobbing, the glasses fizzing, and the
  sparkles twinkling.
- **The year is drawn only in bubbles** (`bubbles.ts`), on a canvas. Each digit
  is a thick line (`DIG_PAT_ARR`, any digit, so any year), and bubbles are
  packed inside it from a fixed seed, so a year always comes out the same.
  Where every bubble is depends only on the seconds since the clink, so
  reduced motion draws the finished year at once. The canvas watches the block
  holding the year and the greeting, whose height changes when the script font
  arrives and moves the year.
- **The glasses** are one drawing (`toast-drawing.ts`) leaned each way around
  its foot, their places worked out so the rims just touch at 16 degrees. The
  champagne is clipped to the bowl and turned against the lean, so it stays
  level.
- **Layouts**: the lettering goes over the glasses, or beside them on a screen
  wider than tall and 500px tall or less, low enough that the link preview's
  630px keeps the stacked layout. On an upright screen the glasses
  rise by a line, leaving the sign-off room under them.
- **Shared with other cards**: the seeded random generator (`ranGenFun` in
  `utils/random.ts`), which moved there from Turkeys Away.
- **Font**: Parisienne, in the card's folder with its extended Latin file for
  names.
- **Tests**: the card's states are desktop, phone, and a phone held sideways
  (844 by 390), and `tests/interaction/toast.spec.ts` reads the year back from
  the canvas's pixels, checking it on both sides of December 26, across a
  decade, and after a turn, that nothing is drawn before the clink, and that
  only allowed motion moves the finished year.
- **Previews**: the tile preview is the finished card captured at 1,920 by
  1,080 with no names, and the link preview
  `public/social/champagne-toast.jpg` ships as a JPEG at quality 90 (about
  51 KB; its PNG was about 372 KB), since its smooth dark gradient showed
  faint blocks at 80.

## Card Grids exception
Decided by the user 2026-10-14, as on TechGeek.dev's Work page. The Gallery's
grid is exempt from the user-level Card Grids rule: its cards change with the
search and the filter and grow as cards are added, so even rows can't be kept.
It steps through three, two, and one columns at 1,024px and 640px as a
centered wrapping row, each tile taking a column's share through
`--car-til-wid`, so a short last row sits centered. Every other card grid on
the site keeps even rows (Home's four featured cards go four, two, and one
across).

## Directory structure
```
src/
  main.tsx, app.tsx      entry point, and the routes, bar, and footer
  pages/                 home/, gallery/, about/, contact/, not-found/, and
                         card/ (the page every card plays in)
  ui/                    the card catalog (cards.ts), the card tile, the
                         share dialog, the motif, and the page list
  cards/                 one folder per card (christmas/, mothers-day/, ...)
  ui/family-card.tsx     the engine the three Family cards share
  ui/snowfall.ts, ...    other pieces two or more cards share, such as the
                         falling snow
  utils/                 motion.ts, rhythm.ts, and random.ts, the
                         reduced-motion check, easing tokens, scale steps for
                         GSAP, and the random helpers the cards' pieces share,
                         promise.ts and reload.ts, which the split-out pages
                         and cards load through, and date.ts, the year the New
                         Year cards name
  assets/                card previews, illustrations, and fonts
  styles/                styles.css: the berry role and the layout values
```
`design/` holds the image, icon, and font render scripts and the git-ignored
image originals (about 100 MB, never committed, decided by the user
2026-10-14).
The WebPs the image script writes keep the 456-byte color profile the
encoder adds (decided by the user 2026-11-14): it's about 3% of a small
preview, and dropping it can shift colors in browsers that read it.

## Converted cards
Decided with the user 2026-10-15, converting the Christmas card first; the
rest follow the same pattern.
- **Each card gets a comparison table** before it's converted: every number
  it uses beside its nearest step on our scale, with the difference. Every
  number is then snapped, and any that doesn't work out is reverted.
- **One folder per card**: `src/cards/<name>/` holds the card's main file,
  named in full (`christmas-card.tsx`, the way a tab's main file keeps its
  `tab-` name), its CSS module, any script only it uses (`balloons.ts`), its
  rendered illustrations, and its fonts. Its preview stays in `src/assets/`,
  since Home and the Gallery show it. The originals go in
  `design/images/originals/<name>-card/`, its preview's original included,
  as `preview-image.png` (decided by the user 2026-12-17, so the folder stays
  organized as the Gallery grows; an image that belongs to no card stays in
  `originals/` itself); a full-screen background renders to the `stage` box,
  twice 1920 by 1080.
- **Fonts** are Fontsource's Latin WOFF2 files, declared with `@font-face` in
  the card's own module, so they load only with the card.
- **Colors are card tokens** (decided by the user 2026-10-16): a card's
  colors are its own, never the site's theme, so a card never reads the
  site's color roles. Every color it uses is a custom property in its root
  rule, at the top of its module, even one another card also uses, named
  `--<card>-<thing>-col` after the card's own prefix (`bir`, `chr`, `foj`,
  `hal`, `tha`, `fam`) and what the color paints, or its hue when it paints
  several things (`--hal-sky-col`, `--foj-whi-col`). An SVG attribute that
  can't read a token sets the color through `style` instead, and JS reads
  the token from the card's root at run time; where neither works, the
  literal keeps a comment naming its token, so a search for the token finds
  every use. A see-through use reads its token as `rgb( from var( --… ) r g b
  / <alpha> )`, which keeps the color exact where an `oklch( from … )` round
  trip shifted the Fourth of July's glows, and a gradient holding one adds `in
  srgb` so it blends as before.
- **Names beyond basic Latin** (added 2026-10-16): a font that shows a
  visitor's name (Birthday's Luckiest Guy, Christmas's Gloria Hallelujah) also
  declares Fontsource's extended Latin file, each face limited to its set's
  characters with `unicode-range`, so the extra file downloads only when a
  name uses a letter such as Ł. Mountains of Christmas has no extended set,
  so the Christmas greeting falls back to Gloria Hallelujah for those
  letters. None of the three has Cyrillic or Greek, which show in a system
  font. `tests/interaction/names.spec.ts` checks the extended files load only
  when needed.
- **The component is a named export**, and the catalog's lazy import maps it
  to the default React.lazy needs.
- **GSAP timelines follow the scale**: durations through `durMilFun` (steps
  below `m03` included, for glitches), distances through `rhyPixFun`, angles
  through `cdnPowFun`, and curves from the easing tokens, registered with
  GSAP's CustomEase through `ui/gsap-ease.ts`'s `gsaEasFun`; GSAP takes
  seconds, so durations usually come through `durSecFun`. Under reduced motion
  the timeline jumps to its end and any JS motion (the snow) never starts.
- **Lettering pinned to the bottom** takes `--car-bar-mar` as its bottom
  margin, which the card page sets to clear the floating bar.
- **Text split by SplitText**: a heading keeps SplitText's own label, but a
  paragraph can't take one, so its visible copy is split with `aria :
  'none'` and marked `aria-hidden`, beside a visually hidden copy of the
  whole text.
- **Base styles to override**: the design package's `p` sets the secondary
  text color, and its headings set weight 700 to 800 and tight letter
  spacing, so a card's lettering resets those it doesn't want.
- **Shadows on split text** go on the whole heading or paragraph as a
  `filter: drop-shadow()`, never a `text-shadow` on every letter, which made
  WebKit's frames take up to 700ms and stalled the timeline.
- **Tests**: each converted card is a shared state at 1,440px and 390px,
  opened at its finished scene under reduced motion, which the accessibility,
  rendering, feedback, and security suites visit; the responsive suite
  measures it across its 14 widths, and the SEO and skip link checks open its
  page once.
- **No z-index between a card and the bar**: every card's root is fixed, so
  its own layers stay inside it, and the floating bar sits one layer above
  the stage.
- **JS motion cleans up after itself**: every loop (snow, leaves, confetti,
  balloons, fireworks) returns a stop function the card's `useGSAP` cleanup
  calls, steps by elapsed time so 60Hz and 120Hz screens match, and never
  starts under reduced motion.
- **Kept layer hints** (decided by the user 2026-11-12, in the audit):
  Halloween's bats (`.batFlyDiv`) and Thanksgiving's falling leaves
  (`.leaFalSvg`) keep `will-change : transform` in their CSS, since each moves
  for most of the time it's shown; the hint is dropped under reduced motion,
  where the bats never fly and no leaf is made. Decided by the user
  2026-11-13: Halloween's twinkling stars (`.staTwiDiv`, `will-change :
  opacity`) and Birthday's balloons (`.balFloSvg`, `will-change : transform`)
  keep theirs on the same terms, since each twinkles or floats the whole time
  it shows, and the Fourth of July headline's spring keeps GSAP's `force3D :
  true`, holding its layer after the spring ends, since WebKit otherwise
  repainted its wide glow whenever something under it changed, stalling frames
  for up to 250ms.
- **The Family cards** (Mother's Day, Father's Day, and the Father's Day prank)
  are one engine, `ui/family-card.tsx`, each card only a record of its lines,
  photos, grid order, and greeting plus a theme class setting `--fam-bac-col`,
  `--fam-tex-col`, and `--fam-tex-fon`, plus `--fam-und-off` where its font
  needs the underline moved. The heart is a CSS mask (`ui/family-heart.svg`),
  so no orientation code or remount is needed, the grid's photos open in a
  dialog, the mosaic runs behind the floating bar (decided by the user
  2026-10-16, every photo keeping at least a third of its area to tap at 320 by
  568), and the greeting's growth is capped to fit the screen. Its halo is
  three plain glows: more layers made WebKit stall while each letter typed.
  A mosaic photo's hover zooms the photo in place within its cell rather than
  lifting the tile (decided by the user 2026-11-14, in the audit), which suits
  a tight mosaic of photos better than a lift.
- **The Family cards' scene controls** (decided by the user 2026-10-16): a
  steady, see-through bar above the floating bar, in the card's own colors,
  with a dot per scene over Previous, Pause or Play, Next, and Skip to end;
  the arrow keys step and the space bar pauses. Previous more than about a
  second into a scene restarts it. The bar fades out with the cursor once the greeting is typed, before it grows.
  Under reduced motion it stays on the finished card, in a strip of its own
  below the mosaic, with no Pause, and steps through each scene as two
  stills: its line written out, then its photo.

## Card conversion pass
Every card was converted on 2026-10-15, the Christmas card with the user and
the rest while the user was away, for review together afterwards. Every style
value was snapped to its nearest token whatever the distance (decided by the
user 2026-10-15), and each value more than 10% from its original was listed
for that review. The interim pieces are gone: the copied hook, the 1.6 line
height on the card page, and the floating bar's z-index of 1000.

## Test suites
Added 2026-10-14, adapted from TechGeek.dev's (see its CLAUDE.md for what
each check does). The user always has their own dev server running on the
usual 5173 (decided 2026-10-14), so Claude never starts one to look at the
site and uses theirs instead. Playwright suites live in `tests/`, one project
per suite and engine in `tests/playwright.config.ts`, which starts its own dev
server on port 5195 and a `vite preview` of a fresh build on 5205 (never the
user's 5173, nor a port a sibling project uses) and stops both afterwards;
the link preview script (`npm run og-images`) plays the cards on its own 5207.
Every suite runs in Chromium, Firefox, and WebKit, Chromium as full headless
Chrome (`channel : 'chromium'`). The states the
suites visit (`tests/support/states.ts`) are every page and the 404 at 390px
and 1,440px, each converted card, the phone menu, the share dialog open on
the Gallery at both widths, and a signable card's share dialog at 390px.
The states a control leads to and a visitor can stay on (added 2026-11-10, in
the audit) live in their own support files, kept out of the rendering suite:
the Gallery narrowed to Family and after a search nothing matches
(`tests/support/gallery.ts`), the Contact form after a refused empty send and
its sent and failed results (`tests/support/contact.ts`, which answers
Netlify's POST with a 200 or a 500), the Mother's Day card's first photo
open, its last scene's photo and line stills under reduced motion, and a
scene paused on its photo while the card plays with motion, reached by
replaying the finished card once its photos have decoded
(`tests/support/family.ts`), and the share dialog after a copy that
worked or was refused (`tests/support/share.ts`), each at both widths, plus
the share dialog opened from the Birthday card's floating bar at 390px.
- `npm run test:accessibility`: axe and the scripted checks, the pre-commit
  accessibility scan, whose names check also fails a shown link that opens a
  new tab without "in a new tab)" in its name (added 2026-11-10). Both run on
  every state above, the reachable ones included. Added 2026-11-10, in the
  audit, from TechGeek.dev's: the names check fails a tree with no link or
  button, the Tab walk fails one that reaches no stop and lists every enabled,
  drawn, non-inert element from its first stop on that Tab never reached (only
  the open dialog's while a modal dialog is open), a start already showing the
  keyboard's ring counting as the first stop, and the reduced motion check
  records every lasting animation and transition from the start of the load,
  skipping the paused scene, which a card reaches only while playing.
  `tests/accessibility/announce.spec.ts` checks the Contact form's alert
  region is in the form and empty on load and holds the error after a failed
  send, which keeps focus on Send Message, that the thank-you takes focus as
  it replaces the form, and that "Send Another" puts it on the name field.
  It also checks the share dialog's status region announces a copy's result,
  and that the Gallery's "Show All Cards" hands focus to the search field.
- `npm run test:interaction`: navigation (including Send a Card and a card's
  round trip from its tile and back through More cards), interaction
  feedback, the phone menu, the contact form (its topic arriving as Not
  specified when none is chosen), the "How It Works" section link, the Family
  photo's and the share dialog's closing fades (each way of closing, with
  motion and under reduced motion), a Family card's "Skip to end" fading the
  finished card in (at once under reduced motion), a tap on the Birthday card
  drawing confetti once its own has settled (none under reduced motion), the
  Ko-fi link, and the extended name fonts, with the checks below.
  - **Feedback probe** (rebuilt 2026-11-10, in the audit, from TechGeek.dev's,
    helpers in `tests/support/feedback.ts`): on every shared state, the
    Contact results, the Gallery's empty search, the paused Family scene, the
    open photo, and the
    share dialog after a copy and opened from a card's bar, each
    reachable link, button, and field is read at rest, hovered, pressed, and
    focused through `focus( { focusVisible : true } )`, and every property
    that changes on it or inside it, its `::before` and `::after` included,
    has to ease, or switch at once under reduced motion. A control filling
    the screen (the open photo) isn't held to a hover look, since it's always
    under the pointer. The Family cards' Pause button, which shows only while
    a card plays with motion, is reached as Play in the paused scene (added
    2026-11-14). The
    toggles in its `TOG_TAR_ARR` (the menu toggle, the
    current bar and drawer links, the open drawer and scrim, the scrolled bar,
    the chosen occasion, the sending button, and the Family scene dots) are
    flipped off, on, and off; the card tiles, Home's envelope and steps, and
    About's family cards have to show and ease their hover; and a state with
    nothing opened fails without its skip link.
  - **Scroll position** (added 2026-11-10, in the audit, from TechGeek.dev's):
    a footer link from the bottom of each page opens the next at its top, the
    current page's own bar link and a phone menu link do too, back, forward,
    and back again return Home to its exact bottom from Contact, which can't
    scroll that far, a reload returns to its position with
    `history.scrollRestoration` read as `manual`, a fresh load opens at the
    top, `#main` added to the address wins over a saved position, malformed
    saved positions raise no error, and with smooth scrolling on a page
    change still lands at the top before it's drawn. `Math.random` is fixed
    at 0.5, so Home keeps its height between visits.
    - **The hash check refuses any scroll call** (fixed 2026-11-15, from
      TechGeek.support's audit): after the hash change it expects no
      `window.scrollTo` call at all, since Firefox records its own jump to
      the target as the entry's saved position before the hook runs, so the
      older check for a call aimed at the saved position could pass a wrong
      restore. Breaking the hook's hash guard fails it in all three engines.
      The hook comes from Vite's dependency cache, so a test of an edit to
      `node_modules/techgeek-design` clears `node_modules/.vite` first.
  - **Skip link**: the first Tab on every page, the 404 page, and every card
    page lands on the skip link fully in view, and its plain click focuses
    `<main>` with no hashchange.
  - **Menu closing**: a plain tap, a Ctrl or Cmd click, and a middle click on
    the drawer's links each close it, the email link included, and a new tab
    click on the brand does too.
- `npm run test:rendering`: full-page screenshots against
  `tests/rendering/baselines/`, with the clock and `Math.random` fixed (Home
  picks its cards at random), the confetti circuit hidden in Chromium and
  WebKit by its `conCirDiv` hook. The three share dialog states capture the
  screen alone (decided by the user 2026-11-10): in full headless Chrome, a
  repeated full-page capture with the dialog open redraws its link field's
  corners differently each time, while screen captures, Firefox, and WebKit
  stay steady, and the Gallery behind it has full-page states of its own.
- `npm run test:responsive`: 14 widths from 320 to 1,920px, the text
  measure, the card grids' rows (even on Home and About, the Gallery's
  last row centered), and no lazy image in view on Home or the Gallery at
  five screen sizes.
- `npm run test:security` (added 2026-11-10, in the audit, from
  TechGeek.dev's): in Chromium only, since they read files, `public/_headers`'
  policy (`default-src 'self'`, every directive only `'self'` or `'none'`, no
  `'unsafe-inline'` or `'unsafe-eval'`) and hardening headers, the built
  `dist/_redirects` ending in the catch-all with every card's rewrite ahead of
  it, the built `dist/_headers` sending noindex with every
  unlisted card's address and file name and no listed one's, no secrets in
  `dist/`, and `npm audit` of the shipped dependencies (skipped with a message
  offline). In every engine, from the preview with each path's built headers
  applied: an injected inline script is refused and reported, every state, the
  reachable ones above included, and the Contact form's sent and failed
  results report no violation but WebKit's select report, every new tab link
  carries `noopener` and `noreferrer`, and each card that takes `?name=` or
  `?from=` shows script-like names as text, as do the share dialog's name
  fields.
  Each check was proven by breaking what it guards.
- `npm run test:seo`: every page's head, every card page's too (listed cards
  indexed with their own `seaStr` description, the unlisted ones noindex), the
  structured data, the raw page, `robots.txt`, the sitemap, and the icons.
  Each card is also reached by a move inside the site and has to swap in its
  own description, which the dev server can't fake. The raw page checks (Home's title and description, and the link preview
  tags of Home and every card's own `<address>.html`) read the build from the
  preview on 5205 (changed 2026-11-10, in the audit), since scrapers read what
  ships.

## Page speed
Started by the user 2026-12-16, from PageSpeed's phone report on Home, which
already scored 100 in its four main categories and 2 of 4 in Agentic Browsing.
Following tech-geek-support's and pomme-deterre-eats' fixes, each measured
with Lighthouse 13 on the build before and after:
- **The script is split by page**: every page but Home loads its code as a
  file of its own (`PAG_LOD_OBJ` in `app.tsx`), and so does the page every
  card plays in (`carPagFun`), while each card was already a file of its own
  (`CAR_LOD_OBJ` and `carLodFun` in `ui/cards.ts`). The pages and cards are
  read with React's `use()` on tracked promises (`utils/promise.ts`), and the
  one Suspense sits in `main.tsx`, around the whole site, so a page or card
  still loading keeps the page before it on screen. `main.tsx` waits for the
  first page's code, and a card's own on a card's address, before rendering,
  through a promise chain rather than a top-level await (see
  tech-geek-support's note). Home's script went from 99 KB to 95 KB
  compressed and its stylesheet from 12 KB to 9 KB.
- **A card's address opens on the card**: since its code is loaded before the
  site renders, "Opening your card…" now shows only when a card is opened
  from inside the site, where the card page starts the card's download as it
  starts its own (`LazCarCom`).
- **A split-out page's styles load after the shared ones**, where they
  used to come before them, so a rule that tied with a shared rule now wins.
  The Gallery's search field and the Contact fields lost their focus ring
  that way, their own zero-width outline outranking the shared ring, so each
  field's focused rule now sets the ring itself. `page-load.spec.ts` checks
  the fields' rings in the built site, and a new rule in a page's module
  that ties with a shared one needs the same care.
- **A missing file reloads the site once** (`utils/reload.ts`), checked by
  `tests/interaction/page-load.spec.ts`.
- **Every split-out page has its own raw HTML** (`rawPagFun` in
  `vite.config.ts`, which took over from the card pages plugin): each card's
  page, and a copy of the built page for About, Contact, and the Gallery
  (`RAW_PAG_ARR`), names its scripts and stylesheets as preloads
  (`modTagFun`), with a rewrite rule ahead of the catch-all. A card whose
  folder in `src/cards` isn't named after its address is listed in
  `CAR_DIR_OBJ`, and the build stops if a page's or card's file can't be
  found. `tests/seo/preloads.spec.ts` opens every raw page and checks it
  names each script and stylesheet the page requests, each fetched once.
- **Fonts**: the site's four fonts are preloaded from the page
  (`PRE_FON_ARR`), all of which Home's first paint shows, and never a card's
  own, which load with the card. A card's page keeps only the two its
  floating bar shows, DM Mono 500 and Syne (`CAR_FON_ARR`). The preloads spec
  fails a preloaded font whose face the page never loads.
- **Preview copies by width**: each tile preview ships as four copies, 400,
  640, 800, and 1,200px wide (`-small`, `-phone`, `-medium`, and the full
  file), chosen through `srcSet` and a `sizes` each page gives its tiles
  (`preSizStr`), measured across the widths in Chromium. PageSpeed's test
  phone shows a tile about 630 device pixels wide and takes the 640px copy,
  and a card in Home's envelope the 400px one. The smaller copies are encoded
  at 0.75, and the two Family mosaics' at 0.6 (800px) and 0.5 (640 and
  400px), the lowest that kept them within what PageSpeed allows a WebP of
  their size, with no difference seen at their sizes; the full copies stay at
  0.85. In Lighthouse's phone run, Home's previews went from about 283 KB to
  about 54 KB, and the Gallery's from about 529 KB to about 144 KB.
  `tests/responsive/images.spec.ts` checks five kinds of screen each show
  the copy cut for them. A new card's preview gets its copies from
  `npm run images`, and `ui/cards.ts` finds them by name.
- **Also**: `_headers` lets browsers keep `/assets/` for a year, the build
  and the dev server write `llms.txt` from the pages and the listed cards
  (`llmTexFun`), which the SEO suite checks against the indexed pages, every
  `/.well-known/` address answers 404, and scripts ship with source maps,
  since the repository is public.
- **Left as is**: the stylesheet still blocks the first paint (about 150ms
  in Lighthouse's estimate), since the security policy rules out inlining
  it. React and the router make up most of Home's script, so PageSpeed still
  lists about 38 KB of it as unused. The two Family mosaics' full previews
  are larger than PageSpeed allows a WebP of their size, which only a screen
  dense enough to need them downloads.
- **The other pages' reports** (from the user 2026-12-16, once the above was
  live; Home, About, and Contact had nothing new). Fixed on the
  `card-page-speed` branch:
  - **A card with no largest paint** (Thanksgiving's report errored with
    NO_LCP): Chromium never counts lettering first drawn fully transparent,
    which the floating bar's fade was, so a card whose own lettering arrives
    late had nothing to count before PageSpeed stopped recording. The bar
    now enters through its own keyframe, `cardBarEnterFadeUp`, which holds
    it hidden until the entrance starts, so its lettering is first drawn as
    it begins to show. `tests/interaction/first-paint.spec.ts` checks, in
    Chromium only, that every card's first largest paint comes by the time
    the bar has arrived.
  - **The Family cards** (Performance 75, a 16.1s largest paint, and 3 MB
    of photos): all ten scene photos used to load as the card opened. Now
    the first loads at once and each later one is released as the card
    reaches its scene, or once the line before it is fully written
    (`relIndArr`, from `posUpdFun`), and the mosaic's photos wait for the
    closing line. On a screen no wider than three quarters of its height
    (`UPR_MED_STR`), each scene takes its photo's upright cut (706 by 941
    at 0.75), since a photo covering an upright screen shows only its
    middle, and a mosaic cell takes the cut when it's at least as upright,
    and otherwise an 800px copy or the full one by the width it needs,
    measured from the cell. A wide screen keeps the full copies. The cards
    name photos by file (`namStr`) and hand the engine every copy's address
    through one glob (`phoUrlObj`). In Lighthouse's phone run the Mother's
    Day card went from 2,994 KB to 316 KB as it opens, and scores 95.
    `tests/interaction/family-photos.spec.ts` checks the pacing and each
    screen's copies.
  - **The mosaic's cells aren't lazy**: Firefox and WebKit fetch a hidden
    lazy image in view at once, and WebKit fetches a file again for a lazy
    image even when another image has loaded it, so a cell gets its address
    when it's released instead.
  - **Largest image preloads** (`PRE_IMA_OBJ` and `imaTagFun` in
    `vite.config.ts`): the Gallery's raw page preloads its first tile's
    preview, the listed Christmas card's its snowman, and each listed
    Family card's its first scene photo, by screen shape, each at high
    priority like the image in the page. The Gallery's sizes live in
    `GAL_SIZ_STR` in `ui/card-data.ts`, which the page and the build both
    read. The preloads spec checks each preload offers what its image does
    and that the file is fetched once. **When the catalog's first listed
    card changes, the Gallery's row changes with it.**
  - **The snowman** gets a 104px copy beside his 180px one.
- **Forced reflow is left** (39 to 69ms on a card's page, unscored): GSAP
  and the cards' scale helpers read computed styles as a card mounts, which
  they need to build its timeline, and the browser would work those styles
  out for the next frame anyway. Tried 2026-12-30, after Up Past Midnight's
  report: reading each easing token once instead of at every step saved
  nothing (45ms of style work before, 44ms after, at a fourth of the
  processor's speed), so it was taken back out.
- **"Document request latency" showing an error** on some reports is the
  audit itself failing, not a finding about the page.


## Dropdown arrow
Done 2026-11-15, from TechGeek.support's audit, per the user-level rule "##
Dropdown Arrows: An SVG File". The Contact topic select (`.fieTopSel`) takes
`appearance : none` and draws the site's chevron from
`pages/contact/select-arrow.svg`, in the muted text color written out as
`#646482`, which also brings the select to the other fields' height. Vite
never inlines an asset (`assetsInlineLimit : 0`), and the security suite's
policy check, which allows only `'self'` and `'none'` in any directive, fails
a `data:` image source, proven by adding one.
