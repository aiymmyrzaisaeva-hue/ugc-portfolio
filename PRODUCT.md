# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: brand marketing managers (SaaS companies especially) evaluating a UGC creator for a paid ad-content collaboration — they need to make a fast go/no-go call on fit and quality. Secondary: UGC agencies and talent buyers vetting the creator for a roster or a specific client brief. The page is written brand-first: it should read clearly to a brand marketer even though agencies also land on it.

## Product Purpose

A personal portfolio site for Aiymmyrza Isaeva, a UGC (user-generated content) creator. It exists to convert a visiting brand or agency into a paid collaboration inquiry by showing ad-ready video work, real performance proof, and clear services/pricing, so the visitor can decide to email without needing a call first.

## Positioning

English-speaking, NYC-based UGC creator specializing in SaaS/language-tech content, with genuine bilingual (English + Russian) delivery. She is early in building her English-language creator presence (@aiymmyrza_isaeva) but not early in content skill: she built a separate Russian-language personal-brand account to ~30K followers from scratch and has driven fast growth for coaching clients (e.g., +5K followers in 5 weeks for one client). That background is real leverage, but it is supporting credibility, not the headline — the site must always read primarily as a UGC creator's portfolio (reel, services, pricing), never as a personal-branding coach's site. Lead with the one verifiable brand-deal case study (Glissit); use the growth background as a secondary trust signal, not the lede.

## Operating Context

A visitor scans quickly, in roughly this order, to judge fit: the video reel (tags/format range), proof (the Glissit case study and its real numbers), then services and pricing — before deciding whether to email. The creator updates the reel, case study, and testimonials herself over time as new brand work is produced; there is no publishing workflow beyond editing the site's content directly.

## Capabilities and Constraints

Single static page (Next.js App Router, no backend/CMS). All copy and video metadata live in `data/content.ts` as plain typed objects/arrays the creator edits directly — this must stay true of any future structural change. The video grid must stay dynamic: adding or removing an entry should not require layout rework (currently sized around 5 items). Undecided: whether to add more brand case studies as they arrive; whether a CMS is ever warranted; TikTok/X handles (not yet provided, currently placeholder links).

## Brand Commitments

Sunny visual identity — primary colors yellow, blue, and green (explicit, binding). Display name: **Aiymmyrza Isaeva**. English-language content and site links point to Instagram **@aiymmyrza_isaeva** (`instagram.com/aiymmyrza_isaeva`) — a distinct handle from her existing Russian-language account. Location: New York, NY.

## Evidence on Hand

- **Real brand deal — Glissit** (a language-learning SaaS): 2 posted videos, bilingual (English + Russian) content. One confirmed video result: **~2,000 likes, ~40,000 views**. The second posted video's exact numbers are not yet confirmed — leave its result field as an explicit bracketed placeholder for the creator to fill in, never estimate or reuse the first video's numbers for it.
- 3 additional example videos made for other brands, produced but not publicly posted — no live stats attached; useful to show range in the reel, not to claim as performance proof.
- **Background credibility (not UGC client work — keep clearly framed as background, not as a brand case study):** grew a separate Russian-language personal-brand Instagram account to ~30K followers from scratch (lifestyle, relationships, personal-branding expertise content). Has helped coaching clients grow their own accounts quickly — example: one client gained +5K followers in 5 weeks. Use this only as short supporting proof (e.g., a bio bullet), never as its own headline section or brand-style case study — doing so would blur her positioning as a UGC creator.
- The English-language account (@aiymmyrza_isaeva) currently has a small, brand-new follower count. **Never display this number on the site** — it would undercut credibility and contradicts the "prove it" principle; the Glissit numbers and background bullet carry the proof instead.
- No testimonials, additional brand names/logos, or further case studies yet. Future work must not fabricate client quotes, brand names, logos, or performance numbers beyond what's listed here — placeholders stay visibly bracketed until the creator supplies real content.

## Product Principles

1. Prove it, don't claim it — lead with the real, verifiable Glissit case study (posted videos + real numbers) over generic claims or account-wide follower counts.
2. Creator first, coach second — the audience-growth background (30K Russian account, client results) is supporting credibility used sparingly (e.g., one bio bullet); it must never become a headline section or read as the product itself.
3. Speak SaaS fluently — video tags, service descriptions, and framing should read as SaaS-native (demos, comparisons, feature hooks), not generic UGC boilerplate.
4. Fast go/no-go scan — a brand marketer should judge fit within the first screen or two: reel, then proof, then services/pricing.
5. Content stays editable by the creator alone — no CMS or backend; everything lives in one typed data file.
6. Never fabricate evidence — testimonials, brand names, and stats come only from the creator; unfilled fields (including the second Glissit video's result) stay visibly marked as placeholders; never display the new English account's small follower count as if it were a proof stat.

## Accessibility & Inclusion

No product-specific requirement beyond standard web accessibility (WCAG AA contrast is already built into the sunny palette tokens).
