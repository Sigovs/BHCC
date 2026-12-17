# BHCC — Beverly Hills Car Club homepage

Preview builds `indexNN.html`, one per client revision round, served by GitHub Pages from `main`.
The current round is **index17** (round 17, Dec 17 2026: index16 plus the price block below). The design
system `design-system-v2.html` is generated from index17 by `python tools/build-ds.py`. Re-run it after
every change to the index.

## Feedback log

- **Typeface (decided Dec 9):** DIN 2014 everywhere, from Adobe Fonts project `myp1kbv`, under Alex's
  licence. Bold for buttons, Demi for headings, labels and card titles, Regular for text.
  No font files in the repo.
- **Type scale:** six whole-pixel steps per tier. Desktop 76/34/26/20/16/14, Tablet 56/30/22/18/16/14,
  Mobile 42/24/20/18/16/14. No new sizes and no fluid in-between values.
- **Caps headings** ("ALEX MANOS, FOUNDER", "SATISFIED CUSTOMERS"): the client reads them as the heading
  of their block, so they are the largest line of that block.
- **Maroon:** buttons on flat grounds are solid #452226, the colour Sell Your Car has on graphite.
  Sell Your Car itself stays a 20% red tint.
- **Client docs:** implement them literally. List every deviation and its reason. Never create
  duplicates to stay literal.
- **Ambiguous ask:** measure the previous index first. That is what the client was looking at when
  writing.
- **Logos and badges:** never cropped. Keep at least 14–16px of air to neighbours.
- **Client messages:** firm, without asking for approval. Links go at the end when the client has to
  read the body first.
- **Mobile QA:** check at a real phone's visible height too (~390x660 under the browser bars), not only
  390x844. Open the burger menu and tap the links. Desktop is approved; mobile fixes stay inside
  `max-width: 760px`.
- **Mobile hero:** plays `assets/video/bhcc-film-mobile.mp4`, a vertical cut of the 24–118s window cropped per
  shot. The still under it is that file's first frame. The menu, when open, covers the full screen.
- **Mobile menu:** one graphite surface edge to edge (the bar's scrim off while open), cross left,
  logo centre, phone right. Never put `display: flex` on `.hdr`: it shrinks the bar and pulls the
  icons to the centre. After touching the header, compare a screenshot with the previous index.
- **Price display (CA CARS Act, Dec 17):** every price shows PRICE / Documentation fee $85 (smaller,
  muted) / TOTAL PRICE (largest). Sale cars: LISTED struck through + SALE in #F2646A (brand red fails
  contrast on graphite). In the Featured cards the block spans the card under the name, View Details
  below it. Old-site mockups (versions A and B) live in `price/`. The $85 fee is our call; the client's
  compliance contact should confirm the disclaimer wording.
