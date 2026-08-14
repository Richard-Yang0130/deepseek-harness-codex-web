# Manual Design QA: DeepSeek Harness Codex-style desktop Web shell

## Comparison target

- Source visual truth: the user-supplied Codex desktop screenshot. The private source artifact is intentionally not committed because it includes personal and operating-system chrome.
- Rendered implementation: a session-local `1440 × 900` capture, ignored under `.artifacts/`.
- Full-view and focused comparisons: session-local QA images, ignored under `.artifacts/`.
- Evidence scope: this file records a manual review, not a portable automated pixel-diff baseline.
- State: desktop Web, Chinese, light theme, one selected project, blank session, populated draft, details closed.
- Viewport: implementation `1440 × 900` CSS px at density 1.
- Source pixels: `2880 × 1864`; the source contains macOS, native-app, and Dock chrome and is consistent with a 2× native capture.
- Implementation pixels: `1440 × 900`.
- Normalization: both complete images were aspect-fit into equal `920 × 760` comparison panels without stretching. Focused crops separately compare the sidebar, hero/composer composition, and composer detail. OS/application chrome was retained and classified as non-product evidence rather than compared as Web content.

## Findings

No actionable P0, P1, or P2 visual mismatch remains in the reviewed blank-state comparison.

- Fonts and typography: both surfaces use the platform sans-serif hierarchy, a restrained regular-weight prompt, compact navigation copy, and small composer controls. DeepSeek Harness copy is intentionally substituted for Codex product copy.
- Spacing and layout rhythm: the 256px implementation sidebar, centered prompt group, 820px composer, attached project strip, 22px surface radius, shallow shadow, and 24px bottom inset reproduce the source's major proportions. The zero-width details rail remains mounted.
- Colors and tokens: neutral near-white canvas, slightly tinted sidebar, quiet borders, subdued secondary text, selected-row fill, and black primary send button match the source hierarchy while focus states retain the DeepSeek blue semantic token.
- Image and icon fidelity: the implementation uses the shipped DeepSeek wordmark and fish asset plus the existing product icon library. It does not introduce a custom Codex/OpenAI mark, CSS drawing, emoji, or placeholder logo.
- Copy and content: the implementation keeps the DeepSeek Harness product name, project/model/permission semantics, and localized Chinese UI. The populated draft mirrors the source interaction state.
- Interaction and accessibility: project selection, draft input, send state, sidebar collapse, session search and selection, settings navigation, model and permission controls, theme switching, and keyboard-accessible workspace selection were exercised. Existing focus outlines, ARIA names, modal dismissal, and reduced-motion rules remain.

The source sidebar includes Codex-only destinations and user data such as Pull Requests, Sites, Scheduled, pinned chats, and unrelated projects. They are intentionally not fabricated because DeepSeek Harness has no matching state owner for those destinations; real Harness search, project, session, settings, plugin, model, permission, tool, details, and background-state functions remain on their existing owners.

## Comparison history

### Pass 1 — blocked

- P2: the DeepSeek fish was inline with the prompt while the source product mark is stacked above it.
- Fix: changed `HeroShell` to place the real DeepSeek fish asset in a centered row above the headline, keeping localized copy below.

### Pass 2 — manual blank-state review passed

- Post-fix local evidence showed the corrected stacked mark, source-aligned hero baseline, attached project strip, populated composer, and bottom dock geometry. The private comparison images remain ignored under `.artifacts/`.
- Geometry evidence: the assembled Web contract reports a 256px sidebar, 820px composer, 24px composer bottom inset, and 0px closed details width at `1440 × 900`.
- Browser evidence: the in-app browser rendered blank, project-selected, populated-draft, active transcript, settings, and dark-theme states. Automated browser tripwires reported no page errors for the geometry contract; the affected package regression passed 620 tests, the full GUI suite passed 3,757 tests, and the assembled Web replay passed 255 tests under Node 24.14.0.

## Residual P3 polish

- Native Codex uses a softer gray product mark; DeepSeek's real black fish is retained as an intentional brand substitution.
- Source-only navigation destinations and account content are omitted rather than represented by non-functional rows.

manual blank-state QA result: passed
