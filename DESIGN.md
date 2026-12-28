# Design

Last updated: 2026-12-28

What each design token is for. The values live only in `app/tokens.css`. Do not copy values into this file.

## Idea

The site follows Apple's product pages: a full-screen opening, then wide bands that alternate between black and dark grey, with large semibold type, a lot of space and rounded tiles. Text is muted and only the key phrases are bright, so a visitor can skim it. The spacing is that of a product page, but the type is as calm as on Apple's profile pages, because the site is about a person.

## Tokens

- `page`: page background (`bg-page`)
- `surface`: raised bands, tiles, form fields, the header and the mobile menu (`bg-surface`)
- `ink`: headings and key phrases (`text-ink`)
- `muted`: body text, labels and borders on hover (`text-muted`, `border-muted`)
- `line`: dividers, form fields and quiet borders (`border-line`)
- `accent`: fill of the main buttons and the outline of a focused form field (`bg-accent`, `outline-accent`)
- `accent-hover`: main buttons under the pointer (`bg-accent-hover`)
- `on-accent`: text on accent (`text-on-accent`)
- `link`: text links (`text-link`)
- `text-base`: reading text, set once on the page body
- `text-display`: the name and job title in the hero
- `text-headline`: section titles
- `rounded-tile`: corners of tiles
- `rise-on-scroll`: the entrance, a fade with a short lift, played once when the element comes up the screen (started by `components/RiseOnScroll.tsx`)
- `--default-transition-*`: the one speed and curve of every hover, focus and menu change

## Rules

- Bands alternate: a `raised` `Section` never follows another. Tiles sit on `page` bands.
- `accent` is only for buttons and `link` only for links. The hero photo, in soft color, and the project pictures are the only other color.
- Separate things with color and space. No shadows.
- Only the hero name and title, and section titles, are large. Titles inside a section are `text-2xl`, the hero intro is `text-lg` or `text-xl`, reading text is `text-base`, and labels are `text-sm` or `text-base`.
- Weights are regular, medium and semibold.
- One entrance for everything below the hero, played once and never tied to the scroll position. The hero is there at once. Things that arrive together follow each other.
- Only things that can be clicked react to the pointer.
- Every animation stops for `prefers-reduced-motion`.
- Light and dark switch through the tokens. No `dark:` classes.
- To add a color, add the token in both themes in `tokens.css`, then add one line here.
