# FBW booking prototype

A clickable prototype of the FBW website and booking flow, by Chromatic.

## How to view it

Open `index.html` in any modern browser (Chrome, Safari, Edge or Firefox). No install or server is needed. An internet connection loads the typeface; without one it falls back to the system font.

Use the **Prototype** panel at the bottom left to switch:

- **Who is booking:** concierge or executive assistant, travel adviser, guest traveller, fractional owner
- **View:** desktop or phone
- **Price:** instant, or needs a person (the human check)
- **Trip status after booking:** being confirmed, confirmed, something changed
- **Currency:** GBP, EUR, USD
- **Client trip link** (on that screen): waiting for approval, upcoming or on the day, and who the client's questions go to

The panel also lists every screen, and a "Why this screen" note links each one to the research.

## The flow

Four steps: **Request → Quote → Confirm → Travel**.

| Screen | What it shows |
| --- | --- |
| Home (public) | Trip search first, operator proof beside it, a named person |
| Booker home | Needs your attention, live trips with one status line, commission for advisers |
| 1 · Request | Two addresses, not two airports; children, pets and bags in one control |
| 2 · Quote | One fixed price and door-to-door time, one recommended aircraft |
| 2 · Human check | A named person confirms helicopter landings, with a deadline |
| 3 · Confirm | Travellers from the client record; card held, not charged |
| 4 · Travel | One status line; amber only when something changed. Guests can save the trip to an account here |
| Client trip link | The page a booker sends their client: approve before booking, then the live trip and the day itself. No sign-in |
| Sign in · find booking | No-password sign-in, and a guest finding a past booking with its reference and a one-time code |
| Client record | People, places and preferences, saved as you book |
| Recovery: expired | What happens when a held price runs out |

### Website pages

Every public page shares the header, a phone menu and a full footer. They follow the page layouts in the v0.3 brief.

| Page | What it shows |
| --- | --- |
| Aircraft | Light jet, midsize jet and helicopter, filtered by need (a dog, skis, no runway). Details open in a panel |
| Routes | Popular routes with fixed "from" prices, and a page per route with an example day and a price box |
| The promise | Six stages you can check, what happens when something goes wrong, and live proof left empty until there are real numbers |
| For advisers | Commission, the SOP template, a workspace preview, fractional owners and a short registration |
| About us | Credentials first, then the story and the people you'll deal with |
| Help and FAQ | Every channel, find a booking, and searchable answers grouped by before you book, before you fly and after you fly |
| Terms and privacy | Booking terms, privacy, who operates your flight and complaints, in plain words first |

## Notes

- All trips, names, prices and times are sample data.
- Square brackets, such as [Operator Ltd], mark facts FBW still has to confirm.
- Messages, payments and sharing are simulated.
