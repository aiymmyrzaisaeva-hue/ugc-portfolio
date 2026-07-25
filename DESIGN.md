---
name: UGC Creator Portfolio
description: A sunlit, ring-bordered one-pager built to earn a brand marketer's fast go/no-go on a SaaS-specialist UGC creator.
colors:
  marigold: "#f5b301"
  sky-cobalt: "#2563eb"
  meadow-green: "#15803d"
  sun-cream: "#fffcf3"
  espresso-bark: "#2b2418"
  cloud-white: "#ffffff"
  butter-cream: "#fbf2d9"
  toasted-taupe: "#6b5f45"
  honey-sand: "#f0dfae"
  alert-red: "oklch(0.577 0.245 27.325)"
typography:
  display:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "normal"
  headline:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "normal"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.06em"
rounded:
  none: "0px"
components:
  button-primary:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.espresso-bark}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  tag-chip:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.espresso-bark}"
    rounded: "{rounded.none}"
    padding: "4px 12px"
  proof-chip:
    backgroundColor: "{colors.espresso-bark}"
    textColor: "{colors.sun-cream}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
  card:
    backgroundColor: "{colors.cloud-white}"
    textColor: "{colors.espresso-bark}"
    rounded: "{rounded.none}"
    padding: "24px"
  card-inverted:
    backgroundColor: "{colors.espresso-bark}"
    textColor: "{colors.sun-cream}"
    rounded: "{rounded.none}"
    padding: "24px"
  social-icon:
    backgroundColor: "{colors.espresso-bark}"
    textColor: "{colors.sun-cream}"
    rounded: "{rounded.none}"
    size: "44px"
  social-icon-on-dark:
    backgroundColor: "{colors.cloud-white}"
    textColor: "{colors.espresso-bark}"
    rounded: "{rounded.none}"
    size: "44px"
---

# Design System: UGC Creator Portfolio

## Overview

**Creative North Star: "The Golden Hour Reel"**

The system reads as a creator's page shot in warm, late-afternoon light: a cream backdrop, one confident marigold accent, and cool sky-blue and meadow-green playing supporting roles rather than fighting for attention. The voice is warm and confident, not loud — this page has to survive a brand marketer's fifteen-second scan and still read as credible, so every sunny choice is paired with restraint: one hue owns a surface at a time, cards separate from the background with a hairline ring instead of a shadow, and the only place all three brand hues appear together is the hero photo placeholder's gradient. Nothing here is neon, filtered, or meme-loud; the explicit anti-reference is the influencer-aesthetic version of "sunny" — oversaturated, high-contrast, attention-grabbing for its own sake. This is optimism with a business case attached.

**Key Characteristics:**
- Cream base, single dominant marigold accent, blue and green held in reserve for specific proof/label moments
- Flat surfaces separated by a 1px ring-border, never a box-shadow
- Every corner is square — buttons, tags, cards, and photos alike sit at true 0px radius; nothing is rounded
- Space Grotesk display type paired with Inter body copy — confident geometric headlines, quiet workhorse text
- SaaS-fluent restraint: warmth without losing the credibility a brand marketer needs to say yes

## Colors

Warm and cream-forward at rest, with marigold doing almost all of the color work; blue and green are deployed sparingly and with intent.

### Primary
- **Marigold** (`#f5b301`): the only color used for calls to action and tag pills. Text sitting on marigold is always Espresso Bark, never white — the color is bright enough that white text loses contrast. The reverse direction matters just as much: Marigold as a *foreground* icon or text color only ever sits on Espresso Bark (`~8.7:1`, e.g. the package-bundle numerals). It never sits directly on Cloud White, Sun-Warmed Cream, Butter Cream, or the translucent-white tint inside the Sky Cobalt band — at those lightness levels marigold drops to roughly `1.7–2.3:1`, well under the 3:1 floor for icons and large text. If a moment on a light surface wants a brand-color accent, reach for Meadow Green instead.

### Secondary
- **Sky Cobalt** (`#2563eb`): reserved for exactly one full-bleed surface — the IG analytics band. It is the system's "proof" color: when cobalt fills a whole section, that section is making a credibility claim (stats, growth numbers).

### Tertiary
- **Meadow Green** (`#15803d`): eyebrow labels ("UGC CREATOR"), checkmarks in the services list, confirmed-result markers (the video grid's real-stat badge), and the decorative icon accent on light cards (testimonial quote mark) where Marigold would fail contrast. Green marks "this is a category label, a confirmed capability, or a proof point," never a CTA.

### Neutral
- **Sun-Warmed Cream** (`#fffcf3`): the page background. Warmer than white, cooler than tan.
- **Cloud White** (`#ffffff`): card and popover surfaces sitting on top of the cream background; also the social-icon fill when that icon sits on a dark section (see The Two-Tone Icon Rule).
- **Espresso Bark** (`#2b2418`): primary text color, the fill for inverted (dark) cards, and the social-icon fill when that icon sits on a light section.
- **Butter Cream** (`#fbf2d9`): muted section backgrounds (the Client Testimonials section) and the muted-fill role generally.
- **Toasted Taupe** (`#6b5f45`): muted/secondary text — captions, footnote asterisks, testimonial roles.
- **Honey Sand** (`#f0dfae`): all hairline borders, dividers, and input strokes.
- **Alert Red** (`oklch(0.577 0.245 27.325)`): reserved destructive/error token, currently unused in the shipped page — no error or destructive states exist yet.

### Named Rules
**The One Surface Rule.** Sky Cobalt owns exactly one full-bleed section at a time (the analytics band) rather than being sprinkled across the page as text or borders. Elsewhere, if a moment needs a second color beyond marigold, reach for Meadow Green before Sky Cobalt — cobalt is rationed to make its one appearance count as a proof signal, not a UI color.

**The No-Neon Rule.** Every color stays inside its documented hex value. Do not brighten, saturate, or filter-treat any brand hue to chase an influencer/meme-loud look — that is the system's stated anti-reference.

**The Marigold-on-Dark Rule.** Marigold as a *foreground* (icon or text) color only ever sits on Espresso Bark. On any light surface — Cloud White, Sun-Warmed Cream, Butter Cream, or a tint inside the Sky Cobalt band — it fails the 3:1 floor for icons and large text. On light surfaces, use Meadow Green for a brand-color accent, or match the surrounding text color when the icon should read as "part of this sentence" rather than "an accent."

**The Two-Tone Icon Rule.** Social icon squares invert to match the section they sit in: Espresso Bark fill on light sections (the header), Cloud White fill on dark sections (the footer). Both tones shift to Meadow Green on hover. The rule exists so the icon's own boundary stays visible — a dark-on-dark or light-on-light fill disappears against its own section.

## Typography

**Display Font:** Space Grotesk (with ui-sans-serif, system-ui fallback)
**Body Font:** Inter (with ui-sans-serif, system-ui fallback)

**Character:** Space Grotesk's geometric, slightly technical letterforms carry SaaS-category fluency into the headlines without losing warmth; Inter stays out of the way for everything read at length.

### Hierarchy
- **Display** (700, `clamp(2.25rem, 5vw, 3.75rem)`, line-height 1.1): the hero H1 ("Meet [Name]") only.
- **Headline** (600, `clamp(1.875rem, 3vw, 2.25rem)`, line-height 1.2): section titles (Organic Examples, Glissit Campaign, Client Testimonials, Services and Packages).
- **Body** (400, 1rem, line-height 1.6): paragraph copy, bullet lists, card text.
- **Label** (600, 0.875rem, letter-spacing 0.06em, uppercase): eyebrow tags ("UGC CREATOR", "TRUSTED BY 40+ BRANDS", section eyebrows) — always set in Meadow Green or Toasted Taupe, never body text color.

### Named Rules
**The Eyebrow Rule.** Every section opens with an uppercase, letter-spaced Label-weight tag before its Headline. The label is the section's one-word promise; the headline is the payoff.

## Layout

Single-column page, sections stacked full-bleed with content constrained to a `max-w-6xl` centered container (`px-6` mobile, `sm:px-8` up). Section vertical rhythm sits at `py-16`–`py-20`; the hero gets extra breathing room (`pt-12 sm:pt-20`, `pb-20`). The hero itself is the one asymmetric layout — a fixed-width photo column (`max-w-[380px]`) beside a flexible copy column on `lg:grid-cols-[minmax(0,380px)_1fr]`, collapsing to a single stacked column below `lg`. Every other section is symmetric and centered. The video reel is deliberately split into two independently data-driven grids, stacked in one section with its own eyebrow+headline each: the Organic Examples grid (`grid-cols-1` on mobile up to `sm:grid-cols-2`, deliberately large tiles spanning half the container width each, currently 4 unposted concept videos) and, below it, the Glissit Campaign grid (a narrower `max-w-xl grid-cols-2`, currently the 2 real posted videos with confirmed results). Both reflow without layout rework as entries are added or removed — never hardcode positions per video, and never move a video across the two grids without confirming its real/posted status changed.

## Elevation & Depth

Flat by design — there is no `box-shadow` anywhere in the system. Depth is conveyed two ways: a 1px `ring-border` hairline separating a Cloud White card from the Sun-Warmed Cream page, and solid color fills (Espresso Bark inverted cards, the Sky Cobalt analytics band) that read as "raised" through contrast rather than simulated lighting.

### Named Rules
**The Flat-By-Default Rule.** Cards separate from the background with a single ring, never a shadow. If a component needs to feel more important, give it a solid fill (inverted dark, or the one cobalt band) — not elevation.

## Shapes

One shape family: every corner is a true right angle, `0px` radius, no exceptions. Buttons, tag pills, cards, the hero photo, the video tiles, the analytics band, the social-icon buttons — all square-cornered rectangles. The system dropped its earlier pill/soft-radius language deliberately: sharp corners read as more precise and technical, which reinforces the SaaS-fluent positioning without spending any color or type weight to say it. Definition and separation now come entirely from the `ring-1 ring-border` hairline and solid fills documented in Elevation & Depth — corners carry no expressive weight at all.

### Named Rules
**The Sharp Corner Rule.** Nothing in this system is rounded. Every element — no matter how small (a 6px bullet dot) or how large (the hero photo, the analytics band) — sits at `0px` radius. If a future component needs to feel "soft" or "friendly," reach for color, copy, or motion; never reach for `border-radius`.

## Components

### Buttons
- **Shape:** sharp rectangle (`0px` radius) — not the `lg`-radius shadcn's own `Button` primitive defaults to, and not the pill shape this system used before The Sharp Corner Rule.
- **Primary (CTA link):** Marigold background, Espresso Bark text, `px-6 py-3`, `text-sm font-semibold`, icon + label. Hover state is a `-translate-y-0.5` lift, not a color change — this system uses motion, not darkening, to signal interactivity on the primary CTA.
- **Note:** `components/ui/button.tsx` (shadcn base-nova) is installed in the repo but not imported by any shipped section; every visible button/CTA is a hand-styled `<a>` following the pattern above. Match this section's spec, not the shadcn default, when adding new CTAs.

### Chips / Tags
- **Tag chip** (video category label): Marigold background, Espresso Bark text, sharp corners, `px-3 py-1`, `text-xs font-semibold`. Sits top-left over a video card.
- **Duration tag:** Cloud White at 90% opacity over the video thumbnail, Espresso Bark text, same sharp-cornered shape, bottom-right.
- **Result badge** (video grid, confirmed-result videos only): Meadow Green text with a small filled checkmark, no fill or border — sits inline under the video title, `text-xs font-semibold`.
- **Proof chip** (hero, footer): reuses the Card-inverted treatment at chip scale — Espresso Bark fill, Cloud White label/detail text, Marigold-colored leading icon (safe here because the fill is Espresso Bark, not a light surface). Used for the one attributed, real result (the Glissit campaign stat), never a generic account-wide number.

### Cards / Containers
- **Corner Style:** `0px` — every card, everywhere, no exceptions. See The Sharp Corner Rule.
- **Background:** Cloud White on the standard card; Espresso Bark (inverted) for the two package-bundle cards, where white text on dark reads as "premium tier."
- **Shadow Strategy:** none — see Elevation & Depth. Separation comes from `ring-1 ring-border`.
- **Border:** Honey Sand-toned 1px ring, always — no card floats without it.
- **Internal Padding:** `p-6` (24px) standard.

### Video Card (signature component)
A 9:16 portrait tile: `aspect-[9/16]`, sharp corners, dark gradient fill (`from-foreground/80 to-foreground`) standing in for a thumbnail, `ring-1 ring-border`. A Marigold tag chip sits top-left, a Cloud-White duration tag bottom-right, and a centered `size-14` Cloud White square (not a circle) holds the play icon.

### Navigation
Sticky header (`sticky top-0`), Sun-Warmed Cream at 90% opacity with `backdrop-blur`, a single Honey Sand hairline bottom border. Nav links are body-weight text that shifts to Meadow Green on hover — no underline, no background chip. Social icons sit right-aligned as sharp-cornered squares that turn Meadow Green on hover with the same `-translate-y-0.5` lift as the primary CTA — see The Two-Tone Icon Rule for which fill they start from.

## Do's and Don'ts

### Do:
- **Do** keep Marigold as the only CTA/action color; if something new needs to feel actionable, reach for Marigold before inventing a new hue.
- **Do** ration Sky Cobalt to one full-bleed surface at a time — see The One Surface Rule.
- **Do** keep every corner at `0px` radius, with no exceptions for size or role — see The Sharp Corner Rule.
- **Do** separate cards from the page with a `ring-1 ring-border` hairline, never a shadow.
- **Do** keep new video-grid entries flowing through the existing responsive grid — never hand-position a video tile. Add unposted concept videos to the Organic Examples grid and real, posted, result-bearing videos to the Glissit Campaign grid; never mix the two.
- **Do** invert the social-icon fill to match its section (Espresso Bark on light, Cloud White on dark) — see The Two-Tone Icon Rule.

### Don't:
- **Don't** add `box-shadow` anywhere; the system is flat by invariant.
- **Don't** push any brand hue toward neon, oversaturated, or filter-loud territory — the confirmed anti-reference is a loud influencer/meme aesthetic, not this sunny-but-credible palette.
- **Don't** let Sky Cobalt's SaaS association tip the page toward generic corporate blue-and-gray B2B styling — it stays one accent among three, never the dominant identity color.
- **Don't** drop in the shadcn `Button`/`Badge`/`Card` primitives unstyled; every shipped component in this system is hand-tuned to the sharp-corner/ring language above, and the scaffolded primitives (rounded by default) don't match it.
- **Don't** fabricate testimonials, brand names/logos, or performance numbers when filling in new components — pull only from PRODUCT.md's Evidence on Hand and keep unfilled fields visibly bracketed.
- **Don't** use Marigold as an icon or text color on Cloud White, Sun-Warmed Cream, Butter Cream, or the Sky Cobalt band — it fails the 3:1 contrast floor there. See The Marigold-on-Dark Rule.
- **Don't** add `border-radius` anywhere, including on small decorative elements (bullet dots, badges) — see The Sharp Corner Rule. If a new component needs to feel soft or approachable, use color, copy, or motion instead.
