# TD-08 · Ananta House, office floors in Fort, Mumbai

Manestream library site, **Teardown remix** track. A leasing page for Ananta House, a 24-storey office tower
on the edge of Oval Maidan in Fort, Mumbai. The building does not exist: every name, figure, floor size,
address and contact on the page is invented sample content, and the contact form sends nothing.

**Built from:** the 250 Broadway teardown study (`reverse-engineered/250broadway/`). Every section and every
move is unchanged: the time-of-day greeting and wipe, the frame, the cell nav that tracks the section in view,
the hero tabs that swap photos and rotate by themselves, the floor and map cards, the scroll-driven sky from
6 AM to 9 PM with windows lighting up after dusk, the count-up stats, the pinned image stack, the map with
list and pins that pan, the split serif line over a parallax photo, the word-by-word story, the line-drawn
building with floors 02 and 03, the floor cards with About / Plan tabs and lightbox, the pinned horizontal
floor scrolls, the scaling gallery, the closing sky and the mobile pill bar. Only the dress changed: palette,
type, copy, names, numbers and meta.

## What changed

| | Teardown study | TD-08 Ananta House |
| --- | --- | --- |
| Frame and brand cell | dark brown `#3B2114` | deep teal `#0F3B36` |
| Dark accent (login, cards, map panel) | navy `#0A1A33` | charcoal `#2A2523` |
| Warm accent (pins, plan fill) | terracotta `#C9775E` | ochre `#C8902E` |
| Paper and panels | `#F6F3EE`, `#EEE6DA` | `#F7F3EA`, stone buff `#EAE2CF` |
| Type | Hanken Grotesk, EB Garamond | Figtree, Instrument Serif |
| Place | a real Manhattan tower | a made-up tower on Oval Maidan, Fort, Mumbai |
| Greeting | "Good Morning, New York." | "Good Morning, Mumbai." |
| Hero line | about business coming together | "Where the Fort Gets to Work" |
| Stats | square feet, US grouping | 4,20,000 sq ft (Indian grouping), 24 floors, completed 2024 |
| Landmarks | the original's park, station, bridge | Oval Maidan, Churchgate Station, Marine Drive, Bombay High Court, Kala Ghoda |
| Big line | the next parade | "Where do you want to watch the monsoon roll in?" |
| Floors | the original's sizes, white box | 18,400 and 19,250 sq ft, 3.6 m ceilings, warm shell |
| Map link | Google Maps | "Ask for directions" goes to the contact form |
| Contacts | placeholders | "Leasing desk", demo phone +91 98200 12345, example.com address |
| Footer | study credit | "A Manestream demo site. Ananta House doesn't exist…" |

## Run it

```
python3 -m http.server 8080
```

`npm install && npm run build` writes `dist/` with GSAP, ScrollTrigger, SplitText, Lenis and the fonts copied
from npm. The local `vendor/` and `fonts/` folders hold the same files, so the page also runs without a build.

## Photos

Every photo slot shows a colour stand-in until a file is dropped into `images/`. The list is in `IMAGES.md`.

## Checks

- jsdom smoke test: 16 ScrollTriggers like the study, no script errors; reduced motion gives 0 and no errors.
- No study names left in the public HTML, CSS or JS.
- `noindex` stays on while the site is a demo.

Status: waiting-asset (photos).
