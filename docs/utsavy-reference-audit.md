# Utsavy visual reference audit — BRJ Gold

Status: Phase 1 in progress  
Reference: https://www.utsavy.in/  
Screenshot reference: user-provided Utsavy homepage screenshot (6 December 2026)

## Confirmed visual direction from the supplied screenshot

- Near-black / charcoal page background.
- White and soft-grey primary typography.
- Saturated rose-pink accent for emphasis, primary actions and selected UI.
- Dark charcoal navigation capsule with a subtle border and rounded ends.
- Large, bold sans-serif hero headline.
- Contrasting pink cursive/script emphasis within the headline.
- Muted grey supporting copy.
- Rounded pill-shaped primary and secondary buttons.
- Hero composition uses a left text column and a right-side collage of floating, overlapping mobile invitation previews.
- Small notification/status card sits near the lower hero area.
- Rounded corners on the preview cards and subtle outlines.
- The screenshot shows a compact centered navigation group, a circular logo at left, and account/credit actions at right.

## Confirmed page structure from the live reference

- Navigation and announcement/offer controls.
- Hero with rotating event-type eyebrow copy, headline, supporting text, CTAs, preview imagery and an attendance notification.
- Interactive feature demonstration.
- Filterable design/template gallery.
- Step-by-step product walkthrough.
- Customer testimonials/social proof.
- FAQ and closing CTA.
- Footer.

## Motion cues visible or supported by the live page structure

- Hero preview cards are layered and positioned independently.
- A draggable preview interaction is present (the live page text exposes a “Drag” affordance).
- The feature demonstration has play, replay and next-feature controls.
- The testimonial area exposes pause and slide-selection controls.
- The screenshot suggests gentle floating / staggered movement, but exact easing, duration, delay and scroll-trigger values are not established by the screenshot or extracted page text.

## Not yet technically verified

Do not label these as exact until browser-level computed-style / asset inspection is available:

- Font family names and font file URLs.
- Exact hex/RGB color values.
- Exact type scale, weights, letter spacing and line heights.
- Header dimensions, card dimensions, spacing and breakpoints.
- Animation keyframes, easing curves, durations, delays and scroll-trigger behavior.
- Whether the hero card motion is CSS, GSAP, or another animation implementation.

## BRJ Gold adaptation

- Preserve the dark, high-contrast layout and rose-pink accent language.
- Use original jewellery photography and BRJ Gold copy; do not reuse Utsavy branding, invitation artwork or product assets.
- Replace invitation mockups with jewellery product/editorial previews.
- Preserve the left-copy / right-floating-collage hero composition.
- Keep all motion responsive and honor `prefers-reduced-motion`.
- Treat any font/color values introduced before technical verification as provisional implementation values, not exact Utsavy tokens.

## Implementation gate

Phase 1 can establish the structural visual system and motion behavior from the supplied reference. Exact font and token matching remains a verification item and must be revisited if computed styles or font assets become inspectable.
