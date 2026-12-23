# FBW prototype: working rules

A clickable prototype of the FBW website and booking flow. The developers rebuild it in the app, so the markup, the theme and the diffs need to be easy to read and copy. When the `flybywire-ui` repository has its own CLAUDE.md, that one wins.

## One HTML file per screen

- Each screen is a plain HTML file: `request.html`, `quote.html`, `confirm.html`. Never build a screen in JavaScript.
- Each state is its own `<section data-state="…" data-label="…">` in that file, written out in full: empty, filled in, loading, error, “Sofia prices this one”. Repeating markup between states is fine. Do not merge states to save lines.
- Link to a state by name: `quote.html#error-no-price`. After adding or renaming one, update `states.html`.
- Phone widths live in the same markup. Phone is the default, `desk:` is for wide screens, `max-desk:` is for phone only.
- The header, footer, chat panel and phone bar are repeated in each file. Change them everywhere, in one commit of their own.

## Style with Tailwind v4 and the theme

- Every colour, font, text size, corner radius and shadow is named once, in the `@theme` block in `styles/theme.css`.
- No `style="…"`. No typed-in colours such as `#0B6E4B` or `bg-[#0B6E4B]`, and no typed-in sizes such as `text-[15px]`. If nothing in the theme fits, ask, or add one named value there.
- Repeated pieces such as `button`, `card` and `tag` are in `styles/components.css`. Icons are in `styles/icons.css`.
- `styles/site.css` is built. Never edit it. Run `npm run build` and commit it with the change that caused it.

## Sample data

- Places, prices, times, aircraft and people live in `scripts/data.js`. Never type them into a screen.
- Show a value with `data-text="trip.destination"` or `data-money="trip.price"`. Repeat a piece with `<template data-each="step in trip.flights.0.steps">`. `scripts/bind.js` lists the rest.
- A change to `data.js` and a change to the design are separate commits.

## JavaScript

- `scripts/app.js` handles interaction only: opening panels, counters, filters, switching states. It holds no colours, no layout and no prices.
- `scripts/prototype.js`, `scripts/states.js` and `states.html` are tools for looking around. They do not go in the app.

## Commits

- One change per commit. Say what changed and why: “Quote: move the Biggin Hill saving above the timeline, so people see it before the price”.
- Edit only the lines that need to change. Never reformat, reorder or rewrite a whole file, and do not run a formatter.
- Before committing, read `git diff --stat`. If a small restyle touches hundreds of lines, undo it and make the edit by hand.

## Words

- Plain UK English and short sentences. Curly apostrophes.
- An error says what happened, whether the money and the trip are safe, and what to do next.
- Amber and red only when something needs attention.
- [Square brackets] mark facts FBW still has to confirm. Never invent them.
- Cards are held, not charged, until the whole trip is confirmed.
