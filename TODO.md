# TODO: Nexframe launch demo (motion library showcase)

Fictional product: Nexframe compact camera. Dark keynote theme, signal-orange accent `#FF5A1F`.
Each section uses one motion library. Library tags and their toggle have been removed.

- [x] **Cinematic launch hero.** A launch-style hero with sequenced typography, layered motion and a prominent call to action. GSAP SplitText line-mask reveal, image settle, pointer parallax. A replay control restarts the intro.
- [x] **Scroll-driven keynote choreography.** Scroll-driven transitions and section choreography make the page feel like one product keynote. Lenis smooth scroll synced to GSAP. Pinned lens zoom reveal with scrubbed spec callouts. Pinned horizontal gallery of sample shots.
- [x] **Feature story.** The fictional product is presented through animated cards, product imagery and bold launch messaging. Motion bento: animated numbers, pointer spotlight card, film-look switcher with shared layout pill, in-view stagger.
- [x] **Interactive SVG and 3D showcases.** Representative effects include SVG animation. Anime.js aperture iris with draggable f-stop dial, snapping and spring release. React Three Fiber procedural lens model the user can rotate.
- [x] **Motion playground with controls.** Hands-on controls replay or switch animation examples. Effects: stagger reveal, spring, timeline, SVG draw. Libraries: GSAP, Motion, Anime.js, CSS. Shows the code for the current pair.
- [x] **Library comparison.** A concise comparison of common web motion libraries, with strengths, ideal use cases and tradeoffs. Master-detail list using real npm and GitHub data collected 2026-10-20.
- [x] **Final launch CTA.** A final call-to-action section with polished hover, focus and entrance states. Countdown, edition picker, email field with inline validation, magnetic submit button, success state. Demo only: nothing is sent.
- [x] **Performance and accessibility.** Reduced-motion support and responsive behavior on desktop and mobile. Pins and scrubs collapse to static layouts under `prefers-reduced-motion`. Horizontal pan becomes native scroll-snap below 768px. 3D canvas loads lazily when near the viewport.

## Marketplace preparation

- [x] **Evergreen demo.** All six catalogs avoid promising a past shipping or email date; the countdown shows a translated demo status when its sample date has passed, rather than four zero counters.
- [x] **Static public entry.** No dormant tRPC login redirect or session-token forwarding is mounted in the static demo entry. Server and database stay disabled; reservation remains browser-only.
**Publication gate (checked outside the source snapshot):** Storage has exactly eight referenced generated WebP assets, no private objects, no truncated listing; official Nexframe logo is verified. Final canonical main is published, HTTP 200 and metadata match, with the six-locale manifest.
