---
name: design-motion
description: Consult the saved design and motion playbook to select, plan, implement, and review polished website effects, footers, text animations, and visual refinements.
---

# Design & Motion Skill

## When to use

Use this skill when asked to design, build, redesign, animate, polish, or review:
- Websites and portfolios
- Hero sections and CTAs
- Galleries and image interactions
- Footers
- Typography and text animations
- Scroll interactions and parallax
- Visual polish and responsive layouts

## Reference library

Read the relevant files in `design-motion-playbook/references/`:
- `design-polish.md`
- `website-effects.md`
- `footer-concepts.md`
- `text-animations.md`

## Workflow

1. Inspect the existing project, design tokens, components, dependencies, and target section.
2. Identify the user goal and the content hierarchy.
3. Select a small number of relevant ideas from the reference library.
4. Explain the visual behavior, placement, rationale, implementation approach, and accessibility/performance trade-offs.
5. Implement one coherent visual direction rather than stacking unrelated effects.
6. Prefer CSS/native browser features where practical; use JavaScript animation libraries, Canvas, WebGL, or shaders only when justified.
7. Support keyboard, touch, and reduced-motion use.
8. Keep essential text readable and available to assistive technology.
9. Test responsive behavior, focus states, overflow, loading, and performance.
10. Summarize the techniques used and any remaining limitations.

## Constraints

- The reference library is inspiration, not an instruction to use every effect.
- Do not add dependencies without explaining why and getting approval.
- Do not remove focus rings or reduce readability for visual style.
- Do not use hover as the only interaction.
- Avoid excessive scroll listeners, blur, particles, and continuous GPU animation.
- Provide graceful fallbacks for unsupported features and reduced motion.
- Preserve the existing brand and design system unless asked otherwise.
