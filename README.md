# TEDxIUC website

Static site for the TEDxIUC events at Istanbul University-Cerrahpaşa, published
at <https://tedxiuc.github.io/> from the `TEDxIUC/tedxiuc.github.io` repository.
Plain HTML and CSS, no build step, in English and Turkish.

## Structure

- `index.html`: home page. The hero shows the next event; "What is TEDx?" and
  the link to the TEDx program are required here by the TEDx rules.
- `events.html`: every event, newest first.
- `tedxiuc-play-2027.html`, `tedxiuc-live-2026.html`: one page per licensed
  event, named after its full licensed name and year.
- `about.html`: About TEDxIUC, the required "About TEDx" and "About TED" texts,
  and the team.
- `sponsors.html`, `contact.html`, `404.html`.
- `assets/css/style.css`: all styling. Colours are at the top under `:root`:
  TEDx black, white and red, plus the university's navy `#122539` and gold
  `#D5A940` from its [corporate identity guide](https://kurumsaliletisim.iuc.edu.tr/tr/content/kurumsal-kimlik-kilavuzu/universite-logolarimiz).
  The header and footer stay black because the TEDx logo may only sit on solid
  black or white. Gold is for use on navy only; red is not for text on navy.
- `assets/js/site.js`: the header menu, the footer and the language switch,
  shared by every page. Edit the `NAV` list there to change the menu.

## Two languages

Every visible string is written twice, as `<span data-lang="en">` and
`<span data-lang="tr">`, and the page language decides which one shows. The
browser's language picks the first one; the EN/TR button switches and
remembers the choice. Page titles come from `data-title-en` and
`data-title-tr` on `<body>`.

## Adding an event

1. Copy the newest event page to `tedxiuc-<name>-<year>.html` and fill it in.
2. Add it to the `NAV` list and the footer's Events list in `assets/js/site.js`.
3. Add a card to `events.html`, and point the home page hero at it.
4. Add it to `sitemap.xml`.
5. Put this site's address on the event's TED.com page.

## Not decided yet

Items still open are marked `class="tba"`; search the project for `tba` to
find them all. The official TED texts ("What is TEDx?", "About TEDx",
"About TED") sit in `required-text` boxes and must be pasted exactly as TED
supplies them. 
## Logo

`assets/img/` holds the official TEDxIUC logo exactly as TED's
[TEDx logo generator](https://landing-pages.ted.com/tedx-logo-generator/index.html)
made it, on a transparent background with its clear space built in:

- `tedxiuc-logo-white.png`: white "IUC", for black backgrounds (header, footer).
- `tedxiuc-logo-black.png`: black "IUC", for white backgrounds (event pages).

Never crop, recolour or redraw them, and only place them on solid black or
white. If TED issues separate logos for an event name (such as TEDxIUC Live),
add them here and use them on that event's page.

## TEDx rules this site must keep

From TED's [TEDx rules](https://www.ted.com/participate/organize-a-local-tedx-event/before-you-start/tedx-rules)
and [design and promotion guide](https://www.ted.com/tedx/organizer-guide/design-and-promote-event):

- The footer line "This independent TEDx event is operated under license from
  TED." stays on every page, word for word.
- Use each event's full licensed name. Only the official TEDx event logo;
  never the TED logo.
- No advertising. The site promotes the TEDx events only.
- Sponsors only on `sponsors.html`, which stays in the menu. Never on the home
  page, and their logos smaller than the event logo.
- Talk videos are embedded from the TEDx YouTube channel, not uploaded here.
  A TEDxLive event may not stream TED content online.
- Photos are credited and released under CC BY-NC-ND.

## Preview locally

```bash
python3 -m http.server 4330
```

Then open <http://localhost:4330>.

## Publishing

Push to `main`; GitHub Pages publishes the repository root. Port 22 is blocked
on the usual network, so push through GitHub's port-443 SSH endpoint:

```bash
git -c core.sshCommand="ssh -o HostKeyAlias=github.com" -c url."ssh://git@ssh.github.com:443/".insteadOf="git@github.com:" push origin main
```
