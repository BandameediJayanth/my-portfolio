# The Chronicles: Portfolio Direction and Roadmap

## Purpose

Evolve the existing portfolio into a cohesive, chapter-based interactive storybook about the developer's journey. Preserve working components and repository conventions; refine the current experience instead of replacing it wholesale.

The creative reference is the user's storybook brief, concept video, and `design-motion-playbook/`. The playbook is a source of selective techniques, not a checklist.

## Agreed creative direction

- Treat manga as a storytelling and panel-composition influence, not as a colorful anime theme.
- Keep the experience editorial, cinematic, restrained, and readable.
- Use a hybrid palette: dark ink-and-amber for the cover and project showcase, with warm, light editorial chapters for contrast. Keep gold/champagne accents selective.
- Favor whitespace, clear hierarchy, and meaningful illustration over decorative density, generic gradients, excessive glow, or constant motion.
- Maintain a chapter numbering and reading-progress language so visitors know where they are in the story.

## Story structure

The long-term narrative uses six chapters:

1. `00 — Prologue: The Cover`
2. `01 — The Beginning`
3. `02 — The Craft`
4. `03 — The Works`
5. `04 — The Journey`
6. `05 — Epilogue: The Next Chapter`

Visitors should be able to scroll naturally, jump directly to a chapter, skip introductory motion, and use the site with a keyboard or touch input. Chapter transitions should be reserved for meaningful story boundaries; do not force page turns on every scroll.

## Motion decisions

- Scroll reveals should play when entering, reverse when leaving, and play again on re-entry.
- Keep intentional one-time effects, such as count-ups, one-time. Do not apply reveal replay behavior indiscriminately to every animation.
- Preserve `prefers-reduced-motion` behavior and keep all content available without animation.
- Keep the calligraphy brush out of the cursor path. Use it only for selected narrative transitions, project-volume openings, or the epilogue.
- Keep the opening brief and skippable. Avoid autoplaying carousels, long loading sequences, looping glitch effects, and continuous particle-heavy motion.
- The current reveal implementation uses GSAP/ScrollTrigger in `components/ui/InkReveal.tsx`; the one-shot `once: true` behavior was preventing scroll reveals from replaying. It now uses `toggleActions: "play reverse play reverse"`. One-time counters in `components/sections/About.tsx` remain unchanged.

## Project showcase decisions

- Replace the tall, expanded project-card list with a **manual carousel**.
- Provide previous/next controls, a `1 / 3`-style position indicator, and touch swipe. Do not autoplay.
- Keep the active project's title, description, technology tags, status, and illustration synchronized.
- Aim for a section that fits within a desktop viewport without compressing content; allow natural vertical scrolling on mobile.
- Projects should feel like illustrated volumes, not ordinary generic cards. A later case study may use: problem, idea, architecture, implementation, results, and verified links.
- Use only verified repository links, demos, metrics, and completion claims.
- The current repository calls the third project “Gaming Assistant”; the proposed “StratCore” name must not replace it without confirmation. Only present a project as completed when repository code or assets support that status.

## Illustration and ink direction

- Use 2D, original ink-brush illustrations as the current direction. The brush should feel hand-drawn and appear as part of the artwork, not as a cursor.
- Remove the floating geometric 3D shapes from the hero and project showcase; they do not fit the storybook art direction.
- Keep the manga influence in panel composition and storytelling, not bright anime styling. Use restrained ink-black, warm paper, and selective amber accents.
- Create distinct 2D project illustrations:
  - DualMind: a dual-core or connected-cognition diagram.
  - Self-Adaptive MLOps: a connected pipeline/system illustration.
  - Gaming Assistant: a controller combined with an analytics motif.
- Favor original SVG/line-art composition, masked ink reveals, animated SVG strokes, and restrained layered parallax. Use effects only when they help explain or transition the story.
- A single 3D calligraphy brush may be reconsidered later, but it is not part of the current implementation direction. Do not add 3D models or effects now.
- Do not remove Three.js/React Three Fiber dependencies until remaining consumers have been audited and the user approves that cleanup.

## Content integrity

- Use facts already supported by the repository or explicitly confirmed by the user.
- Do not invent work experience, companies, awards, testimonials, project results, URLs, dates, achievement claims, or skill proficiency percentages.
- Verify proposed skills, project capabilities, martial-arts achievements, and project metrics before including them.
- Use clearly identified editable placeholders only when necessary; prefer omitting unverified claims.

## Technical and accessibility constraints

- Keep the existing Next.js App Router, React, TypeScript, Tailwind, and GSAP/ScrollTrigger setup. Use the existing 2D SVG/CSS capabilities for new artwork; do not add duplicate libraries or downgrade framework versions.
- Preserve keyboard access, visible focus, semantic controls, touch usability, sufficient contrast, and reduced-motion support.
- No forced scroll locking. Avoid horizontal overflow and keep project case studies readable on mobile.
- Keep project content and controls independent of illustration animation; the current hero and project artwork do not require WebGL.
- Clean up GSAP/ScrollTrigger instances and avoid offscreen GPU work.
- Validate desktop, tablet, and mobile layouts, keyboard operation, reduced motion, and static artwork as the experience evolves.

## Implementation milestones

### Milestone 1 — Repeatable motion foundation

- Make scroll reveals replayable and reversible without changing one-time counters or load-triggered reveals.
- Preserve reduced-motion and cleanup behavior.
- Status: implemented; lint and production build pass, and chapter navigation/section re-entry were smoke-tested in Chrome. Detailed motion-timing and reduced-motion review remain part of the later validation milestone.

### Milestone 2 — Compact project carousel

- Replace the oversized project list with the agreed manual carousel.
- Synchronize project selection, details, technology tags, and project illustration.
- Keep desktop composition compact and mobile scrolling natural.
- Status: implemented; lint and production build pass. Browser observation confirmed the selected project's title, description, tags, and `03 / 03` indicator update to Gaming Assistant. Touch swipe and mobile layout still need dedicated validation.

### Milestone 3 — 2D ink artwork and transitions

- Replace geometric hero and profile scenes with reusable 2D ink artwork.
- Replace project primitives with distinct DualMind, MLOps, and Gaming Assistant SVG illustrations.
- Use a restrained SVG stroke-draw effect and keep complete static artwork visible with reduced motion.
- Revisit a single 3D brush only as a separate future decision.
- Status: implemented; lint and production build pass, project switching replays the SVG stroke drawing, and reduced motion shows completed strokes immediately. Visual/responsive review remains pending.

### Milestone 4 — Verified story content and case studies

- Refine the six chapter narrative using confirmed personal, education, skill, project, and achievement information.
- Add case-study depth and architecture/results only where supporting evidence exists.

### Milestone 5 — Cinematic polish and validation

- Select only a few playbook effects that support the narrative.
- Review responsive behavior, accessibility, reduced motion, performance, and browser errors.
- Keep transitions short, purposeful, and skippable.

## Working cadence

Implement in small, reviewable milestones and keep the application runnable. The user requested lint, production build, and diff review after every two major implementation changes. Do not overwrite unrelated working-tree changes.
