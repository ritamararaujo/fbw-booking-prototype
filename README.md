# FBW booking prototype

A clickable prototype of the FBW website and booking flow, by Chromatic.

## How to view it

Open `index.html` in any modern browser (Chrome, Safari, Edge or Firefox). No install or server is needed. An internet connection loads the typeface; without one it falls back to the system font.

Use the **Prototype** panel at the bottom left to switch:

- **Who is booking:** concierge or executive assistant, travel adviser, traveller, fractional owner
- **Traveller account** (when a traveller is booking): signed out or signed in
- **View:** desktop or phone
- **Sample trip:** one way, return or multi-leg
- **Price:** instant, or needs a person (the human check)
- **Trip status after booking:** being confirmed, confirmed, something changed
- **Currency:** GBP, EUR, USD
- **Client trip link** (on that screen): waiting for approval, upcoming or on the day, and who the client's questions go to

- **Error states:** the ones for the screen you're on, plus a link to all of them

The panel also lists every screen, and a "Why this screen" note links each one to the research.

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

Open `#errors` for the full list, grouped by step, with a "See it" button for each. Every message says what happened, whether money and the trip are safe, and what to do next.

- **Request** checks itself as you type or tap: missing fields, same start and end, too far, too soon, past dates, overlapping legs, legs that don't join up, too many people.
- **Account** errors also work for real: a badly typed email, `alex.morgan@email.com` when creating an account (already exists), and `000000` as the code (wrong code, then locked after three tries).
- The others, such as a declined card or a weather delay, are shown from the panel.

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
- Messages, payments and sharing are simulated.
