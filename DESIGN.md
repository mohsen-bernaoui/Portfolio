# Design

One static page about one person. The work and the facts lead; the styling stays out of the way.

## Look

- **Colour:** painted-door blue on whitewashed paper, taken from the light in the portrait. Blue
  fills the opening and the contact section; everything between is paper or a pale tint of it.
  Dark mode follows the system setting with its own values. Tokens live in `src/index.css`.
- **Type:** Archivo Variable, self-hosted. Headings are set wide (118%) and heavy, text is normal.
- **Shape:** the portrait sits under an arch. Sections are separated by rules and tint, not cards.
- **Pictures of work:** there are no usable screenshots, so each project shows how its parts
  connect. A diagram is a claim: draw only what the code does.

## Rules

- No particles, large blurs, endless animation, custom cursor or fade-ups on scroll.
- Motion has a job or it goes. There are five: the portrait opens like a door on arrival, one signal
  runs through a diagram to show the direction data travels, a problem list opens to its height,
  the header line shows reading progress, and buttons answer a press. All but the progress line
  stop under reduced motion.
- The name and introduction never wait for an animation, and nothing is hidden until a script runs.
- No number or claim that a resume or a project note does not support.
- The page is rendered at build time and ships no React to the browser. A React feature that needs state
  means adding hydration first. Two small scripts, `src/flow-signal.ts` and `src/copy-email.ts`,
  only add to a page that already works.
- Targets stay at least 24px high, focus stays visible, and nothing may scroll sideways at 320px.
