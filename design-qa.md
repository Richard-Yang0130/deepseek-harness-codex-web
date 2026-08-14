# Design QA: Codex-style DeepSeek Harness desktop shell

## Comparison target

- Source visual truth: `/var/folders/yw/xlq1wrcd7mx3wk9sjn0v8z180000gn/T/codex-clipboard-c7bba5f6-093f-49bf-97f6-72fe7efbe90a.png`.
  This private user-supplied image is not committed because it contains personal and operating-system chrome.
- Annotation truth for this iteration: the two in-app Browser comments dated 2026-08-14: center the collapsed New chat control, and temporarily expand the collapsed sidebar on pointer hover.
- Rendered implementation: `.artifacts/design-qa/codex-shell-narrow-844x753.png` at `http://127.0.0.1:4173/`.
- Source pixels: `2880 × 1864`, a 2× native-app capture including macOS chrome. Its product-content width normalizes to about 1440 CSS px.
- Implementation pixels and CSS viewport: `844 × 753` at density 1.
- State: Chinese, light theme, blank Host-cwd Session, details closed, sidebar auto-collapsed, model directory loaded.
- Normalization: the expanded native source and narrow Web implementation are not the same responsive state, so no whole-image pixel-diff claim is made. They were opened together in one comparison input for hierarchy, typography, palette, composer placement, and model-control placement. The focused rail check uses exact CSS geometry and the annotated expected interaction.

## Findings

No actionable P0, P1, or P2 mismatch remains in the annotated scope.

- Fonts and typography: the implementation retains the platform sans-serif hierarchy, regular-weight centered prompt, compact 13–14px composer controls, and localized Chinese copy. The DeepSeek product name intentionally replaces Codex product copy.
- Spacing and layout rhythm: the collapsed rail is 56px. The New chat SVG center now differs from the rail center by `0px`; hover expands the column to 256px and pointer leave restores 56px. The 820px maximum composer, attached workspace strip, 22px radius, shallow shadow, and bottom placement retain the approved desktop shell geometry.
- Colors and tokens: the near-white canvas, subtly tinted sidebar, neutral border, quiet secondary labels, and black send action follow the source hierarchy through the existing DeepSeek theme tokens.
- Image and icon fidelity: the implementation uses the shipped DeepSeek fish/wordmark assets and the existing product icon library. No Codex/OpenAI mark, emoji, CSS drawing, or placeholder brand asset was introduced.
- Copy and content: DeepSeek Harness branding, real workspace name, permission preset, agent preset, configured model name, and reasoning effort remain live Harness data. The blank composer displays the selected model at the source-equivalent lower-right position.
- Model and context information: the default Session exposes the real model selector (`DeepSeek-V4-Flash`, effort `High`) without a manual workspace pick. The context meter intentionally renders only after the provider reports both token pressure and route capacity; its click-open system/tools/messages breakdown is covered by the assembled built-boot test instead of displaying fabricated blank-state usage.
- Interaction and accessibility: the collapsed New chat control remains a 36px button with its localized accessible name. Pointer hover peeks the sidebar without mutating the stored open/closed preference. The model selector remains keyboard accessible and the context meter keeps its dialog semantics.

## Focused comparison evidence

- Browser measurement at `844 × 753`: sidebar width `56px`; New chat icon center delta `0px`.
- Browser interaction contract: hover settles at `256px`; pointer leave settles at `56px`; no page errors were recorded.
- Fresh-page model contract: a default Host-cwd Session is editable and exposes the current model control before any manual workspace selection.
- Context contract: `apps/web/tests/built-boot.snapshot.ts` opens the real occupancy control and verifies the System prompt, Tools, and Messages rows from fixture projections.

## Comparison history

### Pass 1 — blocked

- P1: the collapsed New chat glyph inherited `justify-content: flex-start`, placing its visual center left of the 56px rail center.
- P1: AppFrame derived sidebar state only from persistent/narrow layout state, so the compact rail had no transient hover expansion.
- P2: the annotated stale page had no current Session, making the model seat look absent; the preceding default-Session fix restored the real model control.

### Pass 2 — passed

- Added centered collapsed-button alignment.
- Added transient AppFrame hover expansion without changing the layout store preference or exposing a resize handle during the peek.
- Added browser regression coverage for the default current model, exact rail centering, 56px → 256px hover expansion, 256px → 56px leave collapse, and page-error cleanliness.
- Captured and jointly reviewed the source and revised implementation. No remaining P0/P1/P2 item was found in this iteration's scope.

## Open questions

- The supplied Codex screenshot does not show a collapsed or hover-expanded sidebar state. The current interaction follows the user's explicit annotation and preserves the established 56px/256px Harness geometry.
- Context occupancy is unavailable before the first provider usage sample by design; showing `0%` in the blank state would invent data and is therefore intentionally avoided.

## Implementation checklist

- [x] Center the collapsed New chat icon.
- [x] Expand the closed sidebar on hover without persisting the expansion.
- [x] Collapse it again on pointer leave.
- [x] Keep the default Session model selector visible and functional.
- [x] Preserve the real, data-gated context meter and breakdown.
- [x] Run component, browser, build, documentation, and console-error checks.

## Follow-up polish

- P3: the native Codex source uses a softer gray product mark; the real black DeepSeek fish remains an intentional brand substitution.
- P3: future source captures of Codex's collapsed-hover state would allow timing/easing comparison beyond the current geometry and interaction contract.

final result: passed
