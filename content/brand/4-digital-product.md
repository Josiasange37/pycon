# 4. Digital product

## Design tokens

- Colours, type, spacing, corners, shadows and tilts are named values. Use the name, not the number: `brand-river`, not `#3a5d85`.
- Use `brand-*` for print and images. Use the role names (`bg`, `ink`, `river`, `taxi`, `field-*`) for screens, because they change between day and night.

## Components

| Family | Parts |
| --- | --- |
| Navigation | Menu |
| Actions | Button |
| Content | Title, Card, Facts, Figures, PhotoPrint, StatusTag, IconBadge |
| Grounds and marks | Fields, Sticker, IconRow, Braid, TornEdge |
| Input | FormField |

## States

- Every action has rest, hover, focus, pressed, loading and disabled. See States and FormField.
- Every list has an empty message. Every failure says what to do next.

## Day and night

- Day is cream and paper. Night is lifted navy, never black, and text turns cream.
- Fields keep their role at night: river gets deeper, sun becomes raised ink with yellow accents.
- Stickers, prints, the sun button and the badge keep their colours in both.
- Print, social images and slides always use Day.

## Accessibility

- Text is at least 4.5:1 on its ground, or 3:1 from 24px. The usage note on each colour names the grounds it is safe on.
- Three known limits: `ink-3` on `bg` and `bg-2`, `brand-sun` text on `brand-river` under 24px, and white on `forest` at night.
- Never rely on colour alone. Tags, errors and badge roles also say it in words.
- Targets are at least 44px. Focus is always visible.
- Give every picture a description in the language of the page.
- Mark the language of each text, so screen readers pronounce French as French.
