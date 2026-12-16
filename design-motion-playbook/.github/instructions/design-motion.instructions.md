---
name: Design and Motion Playbook
description: Apply the user's saved design polish, website effects, footer concepts and text animation references when designing or reviewing interfaces.
applyTo: "**/*.{tsx,ts,jsx,js,css,scss,html,mdx}"
---

# Design and Motion Playbook

When creating, redesigning, or reviewing a website or interface, consult the design-motion playbook under `design-motion-playbook/references/`.

## Required behavior

- Treat the playbook as a persistent idea library, not a checklist.
- Proactively suggest relevant techniques when working on a hero, CTA, gallery, footer, typography, landing page, portfolio, or motion design.
- Do not automatically implement every listed effect.
- Select techniques based on the project's brand, design system, content, audience, accessibility, device support, and performance budget.
- Preserve the existing design system unless explicitly asked to change it.
- Before a substantial visual change, briefly state which technique(s) you recommend, where they will be used, and why.
- If a technique's name is ambiguous, explain the proposed interpretation and ask only if the ambiguity materially affects the result.
- Prefer native CSS and browser APIs when sufficient. Add libraries, Canvas, WebGL, or shaders only when justified.
- Respect `prefers-reduced-motion`; provide keyboard and touch alternatives for hover interactions.
- Keep focus indicators, readable text, contrast, responsive behavior, and no unintended horizontal overflow.
- Test on mobile, tablet, desktop, and lower-powered hardware where relevant.
- Avoid continuous offscreen animation, excessive blur, unnecessary particle counts, and expensive scroll handlers.
- Do not claim a performance target has been met without measuring it.

## Design review

Before marking visual work complete, check:
1. Visual hierarchy and alignment.
2. Typography, contrast, and text size.
3. Consistency with design tokens.
4. Focus states and keyboard navigation.
5. Responsive layout and horizontal overflow.
6. Motion smoothness and reduced-motion behavior.
7. Image loading and metadata.
8. CPU/GPU cost and fallback behavior.

## Cross-project portability

The reference library is provider-independent. Copilot, Antigravity, and other assistants should use the same reference files where their workspace supports repository context. Do not assume one assistant can read another assistant's private chat history.
