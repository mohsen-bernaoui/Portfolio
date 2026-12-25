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

- No particles, large blurs, endless animation or custom cursor. The only motion is the button
  press and smooth scrolling, and both respect reduced motion.
- No number or claim that a resume or a project note does not support.
- The page is rendered at build time and ships no React to the browser. A feature that needs state
  or event handlers means adding hydration first.
- Targets stay at least 24px high, focus stays visible, and nothing may scroll sideways at 320px.
