#!/usr/bin/env python3
"""Build design-system-v2.html FROM index16.html — re-run after any change to index16 so the
design system never drifts from the page. Styles are copied verbatim from index16's <style>;
components are the page's own markup. (Was index15 until round 16, Dec 2026: DIN 2014.)"""
import re, pathlib, html as H

ROOT = pathlib.Path(__file__).resolve().parent.parent
src = (ROOT / 'index16.html').read_text(encoding='utf-8')
style = src[src.index('<style>') + 7: src.index('</style>')]
style = re.sub(r'/\*.*?\*/', '', style, flags=re.S)   # no working notes in the client-facing page

def grab(start_pat, tag):
    i = src.index(start_pat)
    depth, j = 0, i
    open_re, close_re = re.compile(rf'<{tag}\b'), re.compile(rf'</{tag}>')
    while True:
        o = open_re.search(src, j); c = close_re.search(src, j)
        if o and o.start() < c.start():
            depth += 1; j = o.end()
        else:
            depth -= 1; j = c.end()
            if depth == 0:
                return src[i:j]

card = grab('<article class="card feat__item">', 'article')
search = grab('<div class="searchbar__in">', 'div')
lang = grab('<li class="has-menu lang">', 'li')
subscribe = grab('<form class="news__subscribe"', 'form')
review = grab('<figure class="review">', 'figure')
promo = grab('<a class="npost npost--promo"', 'a')

def lum(h):
    h = h.lstrip('#'); c = [int(h[k:k+2], 16) / 255 for k in (0, 2, 4)]
    c = [x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4 for x in c]
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]
def cr(a, b):
    la, lb = lum(a), lum(b); return (max(la, lb) + .05) / (min(la, lb) + .05)

colors = [
    ('Graphite', '--dark', '#212528', 'Page ground, every dark section'),
    ('Graphite deep', '--dark-deep', '#171A1C', 'Footer'),
    ('Cream', '--cream', '#EFECE4', 'Body text on dark'),
    ('White', '#fff', '#FFFFFF', 'Headings on dark'),
    ('Muted', '--ink-soft-on-dark', '#A8A49B', 'Meta, captions on dark'),
    ('Brand red', '--accent-red', '#D31720', 'Buttons, edges — never small text on dark'),
    ('Red (text on dark)', '#EC4C54', '#EC4C54', 'Footer column headings'),
    ('Maroon', '--sell-maroon', '#452226', 'Sell Your Car on graphite; Chat Now, Subscribe, See All Articles, promo button, search card'),
    ('Off-white', '--bg', '#FAF9F6', 'Input fields'),
    ('Ink', '--ink', '#1A1A18', 'Text on light'),
]
sw = '\n'.join(
    f'<div class="ds-sw"><span class="ds-chip" style="background:{hx}"></span>'
    f'<b>{H.escape(n)}</b><code>{H.escape(t)} · {hx}</code><small>{H.escape(u)}</small>'
    f'<small class="ds-cr">on graphite {cr(hx, "#212528"):.1f}:1</small></div>'
    for n, t, hx, u in colors)

type_rows = [
    # role, weight, size var, line-height, transform, sizes (Desktop · Tablet · Mobile), sample
    ('Hero', 600, 'var(--t-hero)', '1.04', 'none', 'Desktop 76px · Tablet 56px · Mobile 42px · Demi', 'Beverly Hills Car Club'),
    ('Section heading · H2', 600, 'var(--t-h2)', '1.04', 'none', 'Desktop 34px · Tablet 30px · Mobile 24px · Demi', 'Featured Classics'),
    ('Section heading, caps', 600, 'var(--t-h2)', '1.04', 'none', 'Desktop 34px · Tablet 30px · Mobile 24px · Demi', 'WE BUY CLASSIC CARS!'),
    ('Caps heading', 600, 'var(--t-caps)', '1.15', 'uppercase', 'Desktop 30px · Tablet 26px · Mobile 22px · Demi · caps', 'Alex Manos, Founder'),
    ('Hero subline', 400, 'var(--t-hsub)', '1.45', 'none', 'Desktop 28px · Tablet 24px · Mobile 20px · Regular', "The world's largest dealer of classic cars"),
    ('Sub-heading · H3', 600, 'var(--t-h3)', '1.15', 'none', 'Desktop 26px · Tablet 22px · Mobile 20px · Demi', 'Since 2009'),
    ('Quote', 400, 'var(--t-h3)', '1.3', 'none', 'Desktop 26px · Tablet 22px · Mobile 20px · Regular', '“I’ve been buying and selling the world’s finest classic cars.”'),
    ('Search intro', 600, 'var(--t-intro)', '1.15', 'none', 'Desktop 24px · Tablet 22px · Mobile 18px · Demi', 'Find your dream car, today!'),
    ('Lead', 400, 'var(--t-lead)', '1.3', 'none', 'Desktop 22px · Tablet 20px · Mobile 18px · Regular', 'Real Sellers, Real Results, Great Service!'),
    ('Body large', 400, 'var(--t-body-lg)', '1.75', 'none', 'Desktop 20px · Tablet 18px · Mobile 17px · Regular', 'From one classic car to an entire collection; Alex personally reviews every car offered.'),
    ('Card title', 600, 'var(--t-card)', '1.3', 'none', 'Desktop 18px · Tablet 16px · Mobile 16px · Demi', '1962 Jaguar XKE Series I Roadster'),
    ('Review', 400, 'var(--t-quote)', '1.5', 'none', 'Desktop 18px · Tablet 17px · Mobile 16px · Regular', '“Alex is true to his word, fast and smooth.”'),
    ('Body / price', 400, 'var(--t-body)', '1.6', 'none', 'Desktop 17px · Tablet 16px · Mobile 16px · Regular', 'Every car is personally handpicked by Alex Manos.'),
    ('Button', 700, 'var(--t-body)', '1.2', 'none', 'Desktop 17px · Tablet 16px · Mobile 16px · Bold', 'Sell Your Car'),
    ('Label, caps', 600, '16px', '1.2', 'uppercase', 'Desktop 16px · Tablet 16px · Mobile 16px · Demi · caps', 'What our customers are saying'),
    ('Small / UI', 400, 'var(--t-ui)', '1.5', 'none', 'Desktop 15px · Tablet 15px · Mobile 14px · Regular', 'Mon–Fri 8:30am–5:30pm · Sat 10am–4pm'),
    ('Caption', 400, '14px', '1.3', 'none', 'Desktop 14px · Tablet 14px · Mobile 14px · smallest', 'Stock #17753'),
]
tr = '\n'.join(
    f'<div class="ds-type"><div class="ds-type__meta"><b>{H.escape(r)}</b>' + ''.join(f'<code>{H.escape(x.strip())}</code>' for x in sz.split('·')) + '</div>'
    f'<div class="ds-type__s" style="font-family:var(--font-din);font-size:{fs};font-weight:{w};line-height:{lh};'
    f'text-transform:{tt};{"letter-spacing:.08em;" if tt=="uppercase" else ""}">{H.escape(t)}</div></div>'
    for r, w, fs, lh, tt, sz, t in type_rows)

spacing = [('8', 'card title → View Details · heading → list (footer)'),
           ('12', 'heading → body text'), ('14', 'photos → reviews heading row → reviews'), ('16', 'photo → card title · caps heading → its line · action row → meta line'),
           ('20', 'heading → content (sections)'), ('24', 'section top · body → actions'),
           ('28', 'cards → CTA pair'), ('32', 'section bottom'), ('40', 'founder gutter · hero CTAs → search (min)')]
sections = [
 ('Hero / search', 'hero buttons → "Find your dream car" → search card', '46 = 46 (equal)', '52 / 14', 'Nov s1.2'),
 ('Featured', 'search card → section heading', '32', '34', 'Dec s2.1'),
 ('Featured', 'section heading → cards (equal to above)', '32', '32', 'Dec s2.1'),
 ('Featured', 'section padding top / bottom', '16 / 36', '30 / 32', 'Nov s2.6'),
 ('Car card', 'photo → name · name → View Details (no description)', '16 · 8', '16 · 10', 'Dec s2.2'),
 ('Featured', 'cards → CTA pair', '28', '—', 'Nov s2.6'),
 ('Proof band', 'heading → text', '8', '8', 'Nov s3.1'),
 ('Founder', 'section padding top / bottom', '16 / 20', '24 / 32', 'Nov s4.4'),
 ('Founder', 'caps heading → quote · quote → paragraph (all centred)', '16 · 16', '16 · 16', 'Dec s4.1'),
 ('Founder', 'photo ↔ text gutter', '40', 'stacked', 'Dec s4.1'),
 ('We buy band', 'heading → text · text → buttons · buttons → trust line', '12 · 24 · 16', '12 · 24 · 16', 'Nov s5.1'),
 ('Satisfied Customers', 'section padding top / bottom', '24 / 32', '24 / 24', 'Nov s6'),
 ('Satisfied Customers', 'caps heading → line · line → photos', '16 · 20', '16 · 16', 'Dec s6.1'),
 ('Reviews', 'section padding top / bottom', '24 / 32', '24 / 32', 'Nov s7.1'),
 ('Reviews', 'photos → heading + badge → reviews', '14 · 14', '24 · 24', 'Dec s6.4'),
 ('News', 'section padding · heading row → subscribe → cards', '24 / 32 · 24 · 20', 'same', 'Dec s7.2'),
 ('Footer', 'padding · column heading → links · social icons', '40 / 24 · 8 · 12', '40 / 24 · 16 · 12', 'Nov s9'),
]
sec_rows = '\n'.join(f'<tr><td>{H.escape(a)}</td><td>{H.escape(b)}</td><td>{H.escape(c)}</td><td>{H.escape(d)}</td></tr>' for a,b,c,d,e in sections)

sp = '\n'.join(f'<div class="ds-sp"><span class="ds-bar" style="width:{v}px"></span><b>{v}px</b><small>{H.escape(u)}</small></div>' for v, u in spacing)

page = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>BHCC Design System</title>
<meta name="robots" content="noindex">
<link rel="preconnect" href="https://use.typekit.net" crossorigin>
<link rel="preconnect" href="https://p.typekit.net" crossorigin>
<link rel="stylesheet" href="https://use.typekit.net/myp1kbv.css">
<link rel="icon" href="assets/images/favicon-32.png" type="image/png">
<link rel="stylesheet" href="assets/css/tokens.css?v=11">
<style>

{style}

body {{ background: var(--dark); color: var(--cream); }}
.ds {{ max-width: 1200px; margin: 0 auto; padding: 56px var(--container-pad) 96px; }}
.ds-head h1 {{ font-family: var(--font-din); font-weight: 600; font-size: var(--t-h2); line-height: 1.04; color: #fff; }}
.ds-head p {{ margin-top: 12px; max-width: 70ch; color: var(--ink-soft-on-dark); font-size: var(--fs-body); line-height: 1.6; }}
.ds-head a {{ color: var(--cream); text-decoration: underline; text-underline-offset: 3px; }}
.ds-sec {{ margin-top: 72px; }}
.ds-sec > h2 {{ font-family: var(--font-sans); font-weight: 600; font-size: 1rem; letter-spacing: .14em; text-transform: uppercase; color: var(--cream); padding-bottom: 12px; border-bottom: 1px solid var(--rule-dark); margin-bottom: 24px; }}
.ds-note {{ color: var(--ink-soft-on-dark); font-size: var(--fs-body-sm); line-height: 1.6; max-width: 80ch; margin: -8px 0 24px; }}
.ds-type {{ display: grid; grid-template-columns: 240px 1fr; gap: 24px; align-items: baseline; padding: 18px 0; border-bottom: 1px solid rgba(239,236,228,.07); }}
.ds-type__meta b {{ display: block; color: #fff; font-size: .9375rem; font-weight: 600; }}
.ds-type__meta code, .ds-sw code {{ display: block; margin-top: 4px; font-size: .875rem; color: var(--ink-soft-on-dark); font-family: var(--font-din); }}
.ds-type__s {{ color: #fff; }}
.ds-swatches {{ display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 16px; }}
.ds-sw {{ padding: 14px; border-radius: 12px; background: rgba(255,255,255,.03); border: 1px solid rgba(239,236,228,.08); }}
.ds-chip {{ display: block; height: 64px; border-radius: 8px; margin-bottom: 12px; box-shadow: inset 0 0 0 1px rgba(255,255,255,.12); }}
.ds-sw b {{ color: #fff; font-size: .9375rem; }}
.ds-sw small {{ display: block; margin-top: 6px; color: var(--ink-soft-on-dark); font-size: .875rem; line-height: 1.4; }}
.ds-sw .ds-cr {{ color: var(--cream); }}
.ds-row {{ display: flex; flex-wrap: wrap; gap: 16px; align-items: center; }}
.ds-label {{ display: block; margin: 28px 0 12px; font-size: .875rem; color: var(--ink-soft-on-dark); }}
.ds-sp {{ display: grid; grid-template-columns: 120px 60px 1fr; gap: 16px; align-items: center; padding: 8px 0; }}
.ds-bar {{ height: 14px; background: var(--accent-red); border-radius: 2px; justify-self: end; }}
.ds-sp b {{ color: #fff; font-size: .9375rem; }}
.ds-sp small {{ color: var(--ink-soft-on-dark); font-size: .875rem; }}
.ds-frame {{ border-radius: 12px; border: 1px dashed rgba(239,236,228,.14); padding: 24px; }}
.ds-card {{ width: min(320px, 100%); }}
.ds-lang {{ list-style: none; margin: 0; padding: 0; }}
.ds-lang .hdr__nav {{ display: block !important; }}
.ds-lang .lang__menu {{ position: static !important; opacity: 1 !important; visibility: visible !important; pointer-events: auto !important; transform: none !important; margin-top: 12px; }}
.ds-promo {{ width: min(360px, 100%); height: 456px; display: flex; }}
.ds-promo > .npost--promo {{ flex: 1 1 auto; width: 100%; }}
.ds .news {{ background: none; }}
.ds .news::before {{ content: none; }}
.ds-tablewrap {{ overflow-x: auto; }}
.ds-table {{ width: 100%; border-collapse: collapse; font-size: .875rem; }}
.ds-table th {{ text-align: left; font-weight: 600; color: var(--cream); padding: 10px 12px; border-bottom: 1px solid var(--rule-dark); white-space: nowrap; }}
.ds-table td {{ padding: 10px 12px; border-bottom: 1px solid rgba(239,236,228,.07); color: var(--ink-soft-on-dark); vertical-align: top; }}
.ds-table td:first-child, .ds-table td:nth-child(3) {{ color: #fff; white-space: nowrap; }}
.ds-table td:last-child {{ white-space: nowrap; }}
.ds-lang .lang__menu {{ background: var(--dark-deep) !important; border: 1px solid var(--rule-dark) !important; width: 380px !important; }}
.ds-lang .lang__menu a {{ color: var(--ink-soft-on-dark) !important; }}
.ds-lang .lang__menu a[aria-current="true"] {{ color: #fff !important; }}
.ds-row .hero__ctas {{ margin: 0; display: inline-flex; }}
.ds-how ol {{ margin: 0; padding-left: 22px; max-width: 82ch; }}
.ds-how li {{ margin-bottom: 14px; color: var(--cream); font-size: var(--fs-body); line-height: 1.65; }}
.ds-how li b {{ color: #fff; }}
.ds-rules li {{ margin: 0 0 10px 18px; list-style: disc; color: var(--cream); font-size: var(--fs-body); line-height: 1.6; }}
@media (max-width: 760px) {{ .ds-type {{ grid-template-columns: 1fr; gap: 8px; }} .ds-sp {{ grid-template-columns: 80px 50px 1fr; }} }}
</style>
</head>
<body>
<main class="ds page">
  <header class="ds-head">
    <h1>Beverly Hills Car Club — Design System</h1>
    <p>Every size, colour, space and component on the homepage comes from this page.</p>
  </header>

  <section class="ds-sec ds-how">
    <h2>How this works</h2>
    <ol>
      <li><b>Everything on the page has a role.</b> "Featured Classics", "WE BUY CLASSIC CARS!" and "News &amp; Events" are all a <i>section heading</i>. "SATISFIED CUSTOMERS" and "ALEX MANOS, FOUNDER" are both a <i>caps heading</i> — the largest line of their block. Each role has one font, one weight, one size per screen and one colour, listed below.</li>
      <li><b>A change is made to the role, not to one element.</b> If a section heading should be bigger, every section heading gets bigger. That is what keeps the page consistent: the same kind of text always looks the same.</li>
      <li><b>Spacing works the same way.</b> There is one scale. Space inside a block (heading to its text) is always smaller than space between blocks (one section to the next). That difference is what makes each section read as one unit. Tightening one gap on its own breaks that, so a spacing change is made to the scale and applies to every section.</li>
      <li><b>Components are reused, not redrawn.</b> The red "Sell Your Car" button is the reference for every action button; the search box, Email Alerts and Subscribe take its colour and shape. A button looks the same wherever it appears.</li>
      <li><b>How to ask for a change.</b> Name the role and the direction — for example "section headings one step smaller" or "more space between sections" — and mark it on a screenshot. We change it here once, and the whole page follows.</li>
    </ol>
  </section>

  <section class="ds-sec">
    <h2>Typography</h2>
    <p class="ds-note">One typeface for the whole site: DIN 2014 (licensed, Adobe Fonts). Three weights, each with one job: Bold for buttons, Demi for headings and labels, Regular for everything you read. Every size is a whole pixel on three tiers — Desktop (1025px and up), Tablet (761–1024px), Mobile (760px and down) — with nothing in between. Nothing below 14px.</p>
    {tr}
  </section>

  <section class="ds-sec">
    <h2>Colour</h2>
    <p class="ds-note">One graphite ground for the whole page. Red is the action colour — buttons and edges — not small text on dark (3.3:1). Contrast shown against graphite.</p>
    <div class="ds-swatches">{sw}</div>
  </section>

  <section class="ds-sec">
    <h2>Spacing</h2>
    <p class="ds-note">One scale. Space inside a group is always smaller than the space between groups — that is what makes a section read as one block. Spacing changes go to this scale, once, for the whole page.</p>
    {sp}
    <span class="ds-label">Section by section (px)</span>
    <div class="ds-tablewrap"><table class="ds-table">
      <thead><tr><th>Section</th><th>Between</th><th>Desktop</th><th>Mobile</th></tr></thead>
      <tbody>{sec_rows}</tbody>
    </table></div>
  </section>

  <section class="ds-sec">
    <h2>Buttons</h2>
    <p class="ds-note">"Sell Your Car" is the reference action. Wherever a button sits on a flat ground — Chat Now, Subscribe, See All Articles, the promo card — it is painted solid in the colour Sell Your Car has on graphite (#452226), so they match exactly.</p>
    <div class="ds-row">
      <a class="btn btn--secondary btn--sell" href="#">Sell Your Car</a>
      <span class="hero__ctas"><a class="btn btn--primary" href="#">Browse Inventory</a></span>
      <a class="btn btn--secondary btn--sell hdr__alerts" href="#">Email Alerts</a>
      <span class="news"><span class="news__cta"><a class="btn btn--secondary btn--sell" href="#">See All Articles</a></span></span>
      <span class="news"><button class="btn btn--secondary btn--sell news__subscribe-btn" type="button">Subscribe</button></span>
    </div>
  </section>

  <section class="ds-sec">
    <h2>Search</h2>
    <div class="searchbar">{search}</div>
  </section>

  <section class="ds-sec">
    <h2>Car card</h2>
    <p class="ds-note">Stock number always visible on the photo, lower left. Name, then View Details and price on one line — no description. Photo → name and name → View Details are the same distance.</p>
    <div class="section--featured"><div class="ds-card">{card}</div></div>
  </section>

  <section class="ds-sec">
    <h2>Language picker</h2>
    <p class="ds-note">Flags, alphabetical, automatic-translation note. The same component in the header and the footer.</p>
    <div class="ds-frame"><nav class="hdr__nav"><ul class="ds-lang">{lang}</ul></nav></div>
  </section>

  <section class="ds-sec">
    <h2>Subscribe</h2>
    <div class="news">{subscribe}</div>
  </section>

  <section class="ds-sec">
    <h2>Review</h2>
    <div class="reviews"><div class="ds-card">{review}</div></div>
  </section>

  <section class="ds-sec">
    <h2>Promo card</h2>
    <div class="news"><div class="ds-promo">{promo}</div></div>
  </section>

  <section class="ds-sec">
    <h2>Rules</h2>
    <ul class="ds-rules">
      <li>Change a role, never one element. A heading that needs to be bigger means every heading of that role gets bigger.</li>
      <li>A caps heading sits 16px above the line under it; a heading sits 12px above its text.</li>
      <li>One typeface, DIN 2014: Bold for buttons, Demi for headings and labels, Regular for text. Sizes are whole pixels.</li>
      <li>Inside a group is always tighter than between groups.</li>
      <li>No text below 14px. No red text on dark.</li>
      <li>Photos keep their proportions; bands are not cropped to save height.</li>
      <li>Logos: brand colours, one optical height (30px, wide marks up to 34px), never links. On dark, use the brand's dark-ground version or knock out the white.</li>
    </ul>
  </section>
</main>
</body>
</html>
'''
(ROOT / 'design-system-v2.html').write_text(page, encoding='utf-8')
print('design-system-v2.html', len(page))
