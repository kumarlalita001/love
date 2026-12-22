# Project memory

## Product intent & audience

- Personal romantic photo gallery app, gifted by the user to his girlfriend.
- Holds ~50–100 photos; user will add real photos later by dropping files into `public/photos/` and listing them in `src/data/photos.js` (plain string or `{ src, caption }` entries; captions optional with romantic defaults).
- Mobile-first, viewed primarily on a phone; single recipient/tenant.

## Brand personality & voice

- Romantic, warm, affectionate; hearts, love-letter tone, intimate one-line captions.
- Playful interactivity framed as "sending love."

## Visual design & UX direction

- Deep plum background; cinematic intro: rotating rose-gold light glow behind a beating heart, gold shimmering divider lines, gold-and-rose gradient text.
- Flow: love-letter intro screen (tap the beating heart to enter) → gallery.
- Gallery: two-column masonry photo wall sized for 50–100+ images; photos float into place on scroll; captions fade in on touch; polished shadows, glowing ring hover effects.
- Full-screen viewer with swipe navigation; tapping a photo bursts floating hearts from the tap point.
- Persistent "tap to send love" button with a heart counter.
- Elegant, refined typography; no extra UI/icon libraries beyond lucide-react.

## Decisions, constraints & rationale

- Plain JavaScript (no TypeScript) per user request; React 19 + Tailwind CSS 4 (Vite plugin).
- No database/Supabase — photos served statically from `public/photos/`; heart counter persisted in browser (localStorage), so it is per-device, not shared.
- Seeded with romantic stock photos + captions until user uploads real images.
- Build and lint kept passing.

## Open questions & assumptions

- Heart counter is per-device; a tiny free counter service was offered as an option if the user wants a shared live count.
- Background music on intro was offered as a possible enhancement, not yet requested.
- No multi-user support designed.