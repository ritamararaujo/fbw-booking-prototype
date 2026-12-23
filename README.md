# FBW booking prototype

A clickable prototype of the FBW website and booking flow, by Chromatic.

## How to view it

Open `index.html` in any modern browser (Chrome, Safari, Edge or Firefox). No install or server is needed. An internet connection loads the typeface; without one it falls back to the system font.

- **`states.html`** lists every screen and every state, with a desktop and phone preview.
- The **States** button at the bottom left of each screen lists the states of that screen.
- Every state has its own address, such as `quote.html#error-no-price`.
- `quote.html?all` shows all the states of a screen, one under the other.

## How it is built

| Where | What is in it |
| --- | --- |
| `request.html`, `quote.html`, … | One plain HTML file per screen, with each state written out as its own section |
| `styles/theme.css` | Every colour, font, text size, corner radius and shadow, named in one Tailwind v4 theme block |
| `styles/components.css`, `styles/icons.css` | Repeated pieces, such as buttons, cards and tags, and the icons |
| `scripts/data.js` | Sample places, prices, times, aircraft and people |
| `scripts/bind.js` | Puts the sample data into the screens |
| `scripts/app.js` | Interaction only: panels, counters, filters, switching states |
| `states.html`, `scripts/states.js`, `scripts/prototype.js` | Tools for looking around. Leave these out of the app |

To change the styles, run `npm install` once, then `npm run watch` while you work or `npm run build` when you finish. Both write `styles/site.css`.

`CLAUDE.md` has the working rules for people and AI agents.

## The flow

Four steps: **Request → Quote → Confirm → Travel**.

Anyone can get a quote. To book, a traveller signs in or creates an account, then comes straight back to Confirm with the trip and price kept.

| Screen | What it shows |
| --- | --- |
| Home (public) | Trip search first, operator proof beside it, a named person |
| Booker home | Needs your attention, live trips with one status line, commission for advisers |
| 1 · Request | Two addresses, not two airports; one way, return or up to 6 legs; children, pets and bags in one control |
| 2 · Quote | One fixed price and door-to-door time, one recommended aircraft. Multi-leg trips show one total, with each flight's price and times underneath. No account needed |
| 2 · Human check | A named person confirms helicopter landings, with a deadline |
| 3 · Account | Create an account or sign in (Apple, Google or an email code), with the held price beside it |
| 3 · Confirm | Travellers from the client record or the account; card held, not charged |
| 4 · Travel | One status line; amber only when something changed. Multi-leg trips are grouped by flight |
| Client trip link | The page a booker sends their client: approve before booking, then the live trip and the day itself. No sign-in |
| Sign in | The same no-password sign-in, reached from the header or "My trips" |
| Client record | People, places and preferences, saved as you book |
| Recovery: expired | What happens when a held price runs out |

### Error states

Every error is a state of its screen, listed in `states.html`. Every message says what happened, whether money and the trip are safe, and what to do next.

### Website pages

Every public page shares the header, a phone menu and a full footer. They follow the page layouts in the v0.3 brief.

| Page | What it shows |
| --- | --- |
| Aircraft | Light jet, midsize jet and helicopter, filtered by need (a dog, skis, no runway). Details open in a panel |
| Routes | Popular routes with fixed "from" prices, and a page per route with an example day and a price box |
| The promise | Six stages you can check, what happens when something goes wrong, and live proof left empty until there are real numbers |
| For advisers | Commission, the SOP template, a workspace preview, fractional owners and a short registration |
| About us | Credentials first, then the story and the people you'll deal with |
| Help and FAQ | Every channel, a way to your trips, and searchable answers grouped by before you book, before you fly and after you fly |
| Terms and privacy | Booking terms, privacy, who operates your flight and complaints, in plain words first |

## Notes

- All trips, names, prices and times are sample data.
- Square brackets, such as [Operator Ltd], mark facts FBW still has to confirm.
- The trips are fixed samples. Fields and menus respond, but the price does not change with the address you pick.
- Messages, payments and sharing are simulated.
