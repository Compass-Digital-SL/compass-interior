# Design

## Idea

**Form** is the drawing: plan, proportion, movement. **Finish** is the room: light, timber, cloth. The site keeps showing one turning into the other.

- The homepage opens as an ink drawing. The photograph wipes in from the right, and scrolling completes the room.
- The "Form, then finish" slider compares a drawing with its photograph. The drawings were made from the photographs, and the page says so. It is not presented as before and after.
- One apartment plan is drawn five times, once for each stage of the process.
- Every project has a plan with numbered notes and a finishes schedule with codes (T-01 timber, S-01 stone), as on real drawings.
- The logo is a door in plan: a leaf and its swing.

## Colour

| Name | Value | Use |
|---|---|---|
| Ivory | `#F8F6F0` | Main background |
| Limestone | `#E9E4DA` | Second background |
| Walnut | `#30251F` | Text, buttons, footer |
| Charcoal | `#292B29` | Styles section, gallery |
| Stone grey | `#B9B3A8` | Image placeholders, fine detail |
| Oak | `#A58A6A` | Text selection, plans |
| Sage | `#8C927E` | Plans |

Each project adds one accent, taken from its own photographs.

## Type

Rufina for headings, Albert Sans for everything else. Both are self-hosted. Large headings are in capitals. Project, material and people names stay in sentence case. The small label style is kept for things that carry it on a drawing: numbers, codes and captions.

## Layout

Twelve columns. Wide and tall photographs share rows as 7 and 5, and `src/lib/spans.ts` works out the rows again when the portfolio is filtered, so there are no gaps. Corners are square. No shadows, no cards, and gradients only where text sits on a photograph.

## Motion

The hero, a slight settling of large photographs, and page cross-fades. All of it is CSS. With reduced motion switched on, everything is shown finished and still. Image wrappers use `overflow: clip`, because `hidden` would make them the scroller that the scroll animations follow.
