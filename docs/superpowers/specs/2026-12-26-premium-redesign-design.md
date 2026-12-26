# Premium redesign: design and build plan

Status: approved in conversation. Lead with Zorbit Ledger, then ICONIUM, then the rest.

**Why:** the site looked busy, used very small text and buried the strongest work. It should sell Zorbit Ledger to shop owners first and custom work second.

## Approaches
1. **Lead with Zorbit Ledger (chosen).** A repeatable product, and a clear first message.
2. Lead with custom projects. Suits larger one-off clients, but says nothing specific up front.

## Fixes
- Inquiry API reports failure when the team notification is not delivered.
- Mask emails, cost prices and customer names in screenshots. Remove the grant draft from the repository.
- Phone menu on every page; no sideways scroll.
- Compressed images. No dead social links.

## Design
- Keep black, orange `#E8571A` and the logo. Alternate with light sections. Archivo throughout, body text 16px or larger, nothing under 14px.
- Signature element: a handwritten sales book the visitor drags aside to reveal the real Ledger dashboard.
- No loader, privacy pop-up, tilt, glow, node field, section codes or justified text.

## Pages
- `/`: hero, Ledger, selected work (ICONIUM first), services, process, testimonials, contact.
- `/zorbit-ledger`: product page. `/work`: all work. `/about`: company and founder. `/founder` redirects to `/about#founder`.
- `/case-studies/*`: existing addresses kept, ICONIUM added.

## Non-goals and anti-goals
- No invented prices, results, metrics or client claims. Prices are added when supplied.
- No online Ledger demo, new store product or school portal in this change.

## Checks
Type-check, production build, API success and failure paths, every route at 1440px and 390px for overflow, small text, console errors and broken links.
