# 10 Named Website Effects

These are creative effect concepts. The names alone do not fully specify an implementation, so agree on the intended visual behavior before coding.

1. **Exploded view** — Separate a product, object, or composition into spatially arranged parts, often revealing how it is assembled.
2. **Before/after hero** — A hero section that compares two states, commonly using a draggable divider or synchronized reveal.
3. **Liquid distortion** — Distort imagery or typography with a fluid, wave-like displacement effect.
4. **Venom button** — A sticky, elastic, or liquid-like button interaction. Confirm the desired reference behavior before implementation.
5. **Spiral gallery** — Arrange images or cards along a spiral path, potentially with scroll or pointer-driven movement.
6. **Particle portrait** — Build or reveal a portrait from animated particles, points, or small image fragments.
7. **Image accordion** — A row or stack of image panels that expand on hover, focus, or selection while neighboring panels contract.
8. **ASCII animation** — Render imagery or motion using animated ASCII characters.
9. **3D parallax** — Create layered depth by moving foreground/background elements at different rates in response to scroll or pointer movement.
10. **Dither explosion** — Use a pixel/dither-style transition that breaks an image or object into a dissolving or expanding pattern.

## Implementation guidance

- Use CSS transforms, masks, clipping, and gradients for effects that do not require WebGL.
- Use Canvas/WebGL/shaders only when the effect needs them.
- Provide a static or reduced-motion fallback.
- Keep text and essential controls usable if the effect fails.
- Avoid continuous GPU-heavy animation when the section is offscreen.
- Test touch interaction; do not make hover the only way to access content.
