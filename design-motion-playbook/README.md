# Personal Design & Motion Playbook

A reusable reference library for AI coding assistants, Copilot agents, Antigravity, and human developers.

## Purpose

Use this library as a design reference when planning, building, reviewing, or improving websites and interfaces. It is not a checklist and does not mean every effect should be used on every project.

## Collections

1. `references/design-polish.md` — 17 visual polish and usability tips.
2. `references/website-effects.md` — 10 named website effects.
3. `references/footer-concepts.md` — 7 creative footer concepts.
4. `references/text-animations.md` — 18 text animation techniques.
5. `../.github/instructions/design-motion.instructions.md` — project-wide AI guidance.
6. `../.github/skills/design-motion/SKILL.md` — reusable design and motion skill.

## How AI assistants should use this

- Consult this playbook when creating or improving a website, landing page, portfolio, hero, gallery, footer, CTA, typography, or animation.
- Recommend only effects that serve the content, brand, hierarchy, or interaction.
- Before implementation, explain the intended effect, where it belongs, why it fits, its performance/accessibility implications, and its fallback.
- Do not add effects merely to demonstrate technical ability.
- Preserve the project's existing design system unless the user explicitly asks to change it.
- Prefer CSS and native browser capabilities where practical; use animation libraries or WebGL only when the effect justifies the complexity.
- Keep motion purposeful, responsive, and accessible. Respect `prefers-reduced-motion`.
- Avoid horizontal overflow, tiny text, weak contrast, distracting motion, and excessive simultaneous animation.
- For complex effects, prototype one section first and validate it before expanding the pattern.
- Treat the source lists as idea references. Some entries are descriptive names rather than complete implementation specifications; clarify or propose an interpretation before building ambiguous effects.

## Suggested workflow

1. Inspect the project and its design tokens.
2. Identify the page/section and user goal.
3. Select at most a few high-value techniques.
4. Present a short design direction before substantial changes.
5. Implement progressively.
6. Test desktop, tablet, and mobile.
7. Check keyboard use, focus visibility, reduced motion, contrast, loading, and performance.
8. Report what was used and why.
