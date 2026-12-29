# 3. Visual identity

Each part is drawn live on this page: Lockup, Mark, LogoMisuse, IconRow, Braid, Title, Fields, Sticker, PhotoPrint.

## Logo

| Version | Use it for | File |
| --- | --- | --- |
| Lockup: badge and name | First choice everywhere | `Logos/lockup-night.png`, `Logos/lockup-cream.png` |
| Badge alone | Profile pictures, stickers, merch, where the name is written nearby | `Logos/badge.png` |
| Figure, two inks | Small sizes, embroidery, stamps | `Logos/mark-night-river.svg`, `Logos/mark-cream-sun.svg` |
| Figure, one ink | Engraving, one-colour print | `Logos/mark-night.svg`, `Logos/mark-cream.svg` |

- **Clear space:** a quarter of the badge width on every side.
- **Smallest size:** badge and lockup, 40px or 12 mm wide for the badge. Figure, 20px or 7 mm high.
- **Wrong uses:** see LogoMisuse.
- **Credit** near the logo's explanation: after La Nouvelle Liberté by Joseph-Francis Sumégné. PyCon is a trademark of the Python Software Foundation.

## Colour

- **Main:** `brand-river` with `brand-cream` text. **Secondary:** `brand-paper`, `brand-night`. **Highlight:** `brand-sun`.
- Rough share on one piece: river 50, paper or cream 30, night 12, sun 8.
- Text pairs that read well at any size: `brand-night` on cream, paper or sun; `brand-cream` on river or night; `brand-sun` on night; `brand-river` on cream or paper.
- `brand-sun` on `brand-river`, and the reverse, is for large titles only.
- Flat colour. No gradients, no tints between the brand colours, no brown.
- The screen values are the master. Ask the printer for a proof before choosing CMYK or spot values: `brand-river` and `brand-sun` shift the most.

## Typography

| Role | Typeface | Style |
| --- | --- | --- |
| Titles | Inter, weight 900 | `hero-title`, `page-title`, `section-title`, `h2` |
| Text, lockup, year | Space Grotesk | `lede`, `body`, `small`, `eyebrow`, `year` |
| Stickers, signs | Saira, narrow, capitals | `sticker-label`, `edition-label` |
| One human sentence, captions | Newsreader Italic | `statement`, `caption` |
| Dates, labels, contact | IBM Plex Mono | `data`, `status` |

- Two faces on a small piece, three at most on a large one. Inter and Space Grotesk are always the base pair.
- Pull title tracking tight, from -0.035em to -0.08em. Never tighten text.
- Bangers belongs to the 2026 logo. Do not use it for 2027.
- All six families are free and open. Get them from Google Fonts.

## Layout

- 12 columns on wide pieces, 4 on phones and social posts. Margins 6 to 7% of the width.
- Titles sit left, or bottom right beside the statue. Text is always left-aligned, never centred in blocks.
- Screens: side margin from `gutter-min` to `gutter-max`, sections from `section-min` to `section-max`, content up to `measure`.
- Corners say what a thing is. Cut paper is square (`radius-none`), prints `radius-print`, buttons `radius-field-button`, cards `radius-card`, tags `radius-pill`.
- Tilt stickers and prints with the `tilt` tokens. Keep everything else straight.

## Icons

- Line icons on a 24px grid, 1.75px stroke, round ends, one ink. There are 40, plus `arrow-out`.
- Draw a missing icon on the same grid and stroke. Do not mix in another icon set, filled icons or emoji.
- For X, LinkedIn, YouTube, GitHub, Discord and WhatsApp use each company's official symbol.

## Illustration

- The statue is the illustration of 2027: `statue-woven.webp` in full colour, `statue-river-ink.webp` in one ink.
- Keep the face, the raised arm and the standing leg. It may leave the page at the top or the bottom.
- Commission new art in the same spirit: one figure or object made from many found pieces. Do not generate a new face for the statue.

## Photography

- Real people from the 2026 edition, close, busy and smiling. Hands, laptops, raised arms, full halls.
- Warm, natural colour. No filters, no blue overlay, no stock pictures.
- Show them as paper prints with `tilt-print-odd` and `tilt-print-even`, or full width without tilt.
- Ask for permission before a recognisable person leads a campaign.

## Patterns and textures

- **Braid:** three threads, large, leaving the frame. **Icon row:** one small line near a corner. **Torn edge:** one sun strip. **Paper:** stickers and prints.
- Choose one pattern for each piece.

## Motion

| What moves | How | Time |
| --- | --- | --- |
| Statue or main picture | Rises 6% and appears | 1.6s |
| Title | Line after line, 0.08s apart, from below | 1.1s |
| Stickers | Drop in and overshoot a little | 0.9s |
| Text and buttons | Rise 18px and appear | 0.9s |
| Hover | Lifts 2px | 0.18s |

- Curve: `cubic-bezier(0.22, 1, 0.36, 1)`, a fast start and a soft stop. Only stickers may bounce.
- In video, threads draw themselves and stickers land. Nothing spins, nothing flashes.
- With Reduce Motion on, show the final picture at once.
