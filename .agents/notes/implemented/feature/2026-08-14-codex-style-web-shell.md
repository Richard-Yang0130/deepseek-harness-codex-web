# Agent Note: Codex-style desktop Web shell

Status: implemented

English | [中文](2026-08-14-codex-style-web-shell.zh.md)

## Problem

The shipped Web application exposes the complete Harness browser feature set, but its visual hierarchy and interaction layout differ from the Codex desktop application. The requested product keeps DeepSeek Harness branding and behavior while presenting the browser application through the Codex desktop information architecture and visual language.

A visual-only replacement can break behavior when it bypasses the client plugin roster, replaces registered slots with disconnected mock components, or duplicates Session and RPC state in a second frontend. The redesign needs a measurable visual target and must preserve every existing browser capability.

## Decision

Refresh the desktop Web shell inside the existing Vite, React, CSS Modules, Cordis client plugin, and slot architecture. Keep the host packages, RPC methods, Session events, client runtime stores, plugin roster, and business component behavior unchanged. The implemented scope changes the default sidebar geometry, primary new-Session entry, project heading, empty conversation hero, and composer dock. Details, settings, overlays, and feature renderers keep their existing presentation and state owners.

The product remains DeepSeek Harness. The shell uses the shipped DeepSeek name, whale mark, model/provider names, and brand assets. It does not display Codex or OpenAI product branding. Codex is the interaction and visual reference only.

The first release targets desktop browsers. The reference viewport is 1440 × 900 CSS pixels, with supported desktop widths from 1180 pixels upward. Responsive phone and tablet layouts are outside this proposal. Existing narrow-layout behavior remains functional but is not part of pixel-fidelity acceptance.

## Architecture

`@deepseek-ai/dsh-client-ui-layout` continues to own the root slot, layout store, theme presentation, sidebar and details geometry, and panel actions. Its existing three-column `AppFrame` remains in place; the default expanded sidebar width and shell tokens are adjusted without changing the `ctx.layout` service or the `sidebar`, `conversation`, `details`, and `shell.overlay` slot keys.

`@deepseek-ai/dsh-client-ui-sidebar` continues to obtain workspaces, Sessions, search, running state, settings actions, and subagent activity through the existing runtime services. The existing sidebar keeps its workspace browser, search, Session tree, and settings access while presenting a flat Codex-style new-Session row and a visible Projects heading.

`@deepseek-ai/dsh-client-ui-conversation` keeps its Session-scoped stores, projection hooks, queue actions, streaming assembly, composer seats, details seats, and empty-state ownership. The redesign changes layout and styling around these registrations without replacing their state owners.

Feature packages keep registering into their current slots. Tool rows, permission prompts, user questions, plans, goals, jobs, skills, subagents, attachments, model selection, deliverables, message feedback, workflows, trajectory views, settings tabs, and plugin configuration remain mounted by the shipped bundle roster.

No second Next.js application, Tailwind layer, shadcn component tree, mock backend, or parallel Session store is introduced. The AI Website Cloner workflow contributed screenshot reconnaissance and manual visual comparison only.

## Functional placement

| Harness capability | Codex-style placement |
| --- | --- |
| Create Session, Session search, Session selection | Left navigation and project Session lists |
| Workspace selection and management | Project/workspace groups and workspace picker |
| Session running, subagent, and background job state | Session row indicators, header actions, and details panel |
| Conversation history, Markdown, reasoning, tool trees | Center conversation column |
| Commands, skills, references, attachments, plan, model, permission policy | Composer and anchored menus |
| Approval and user-question flows | Composer takeover or centered overlay, preserving current owner semantics |
| Goal, queue, and steering state | Composer dock and compact status rows |
| Produced files, feedback, copy, fork, message actions | Turn tail and message action strip |
| Terminal, diff, tool details, trajectory | Collapsible right details column |
| General, model, plugin, locale, theme, and preset settings | Existing settings dialog, tabs, and forms |
| Connection and runtime errors | Existing banner/toast owners in the shell overlay |

## Visual system

The shell uses platform system fonts, a low-contrast neutral sidebar, white conversation canvas, one-pixel neutral dividers, compact 32–36 pixel navigation rows, 7–9 pixel navigation radii, 16–19 pixel composer radii, and restrained shadows. DeepSeek brand color appears in the whale mark, running indicators, selected controls, and model-specific accents rather than replacing the neutral Codex hierarchy.

The reference empty state matches the supplied Codex screenshot in composition: fixed left navigation, centered product prompt, and a bottom-centered composer with a workspace cap. Active conversation, message actions, settings, overlays, and the independently collapsible details column retain their existing renderers and were smoke-tested inside the refreshed shell.

Theme tokens remain owned by `ui-theme` and projected by `ui-layout`. Light and dark modes use the same component geometry. Visible strings use the existing locale service; the redesign must not hardcode Chinese into components that currently localize.

## State and error handling

Blank, loading, disconnected, reconnecting, running, queued, steering, approval, question, failed, aborted, and completed states continue to derive from existing runtime snapshots. A visual container may not infer a new business state from DOM presence or duplicate server state in React-local storage.

The details panel remains mounted at zero width when closed so terminal, diff, and trajectory state retain identity. Session switching retains the current layout rule that closes details before rendering a different Session. Sidebar collapse and resize actions continue through `ctx.layout`.

Existing settings validation, plugin load failures, provider configuration errors, permission rejections, retry actions, and connection banners retain their current operations. The redesign changes hierarchy, copy only when required for the DeepSeek-branded Codex presentation, and visual treatment.

## Visual reconstruction workflow

The supplied Codex screenshot is the authoritative visual reference for the blank desktop composition. A 1440 × 900 implementation capture was placed beside the supplied image and inspected manually, with operating-system and application chrome treated as non-product context.

The automated browser contract protects the measurable blank-shell geometry: a 256 px sidebar, an 820 px composer, a 24 px bottom inset, a zero-width closed details rail, DeepSeek-branded localized copy, and removal of the previous decorative preview treatment. It is a geometry and branding tripwire, not an automated pixel-diff baseline.

The source screenshot and local comparison images are not committed because the supplied image contains personal and operating-system chrome. Active conversation, details, settings, and dark-theme states were functional smoke tests; this implementation does not claim pixel-level matching for states without supplied Codex references.

## Alternatives considered

**Apply a CSS-only theme to the existing DOM.** This minimizes source changes but cannot reproduce the Codex information hierarchy, composer geometry, details placement, or Session grouping. Complex selectors would also couple the theme to incidental markup.

**Build a separate Next.js clone from the AI Website Cloner template.** This maximizes visual freedom but duplicates the Vite/React/Cordis client runtime, conflicts with the live backend and plugin-loading requirements, and creates a second feature implementation. The template workflow is useful; its scaffold is not.

**Rewrite every client package and business component.** This provides complete DOM control but needlessly replaces tested state owners and makes upstream integration expensive. Rebuilding the shell and restyling existing business renderers provides the required fidelity with a smaller regression surface.

## Verification

- The assembled Web contract passes at 1440 × 900 with a 256 px sidebar, an 820 px composer, a 24 px bottom inset, and a zero-width closed details rail.
- The shipped `dsh-web-app` browser plugin roster, RPC methods, Session event types, slot keys, client runtime stores, permission semantics, queue semantics, and plugin configuration formats are unchanged.
- The complete client and host GUI suite passes: 272 files and 3,757 tests passed, with one test skipped.
- The assembled Web replay suite passes under Node 24.14.0: 76 files and 255 tests passed, with one file and 15 tests skipped. The repository's Node 22.22.1 tsdown watch-loader incompatibility was isolated from product behavior; the supported Node 24 runtime passes the HMR scenario.
- Browser verification exercised project selection, draft submission, active transcript actions, sidebar navigation, settings navigation, model and permission controls, details behavior, and light/dark theme switching.
- Manual side-by-side QA of the blank desktop composition passed after stacking the real DeepSeek fish mark above the localized prompt. This is a local design review, not a committed screenshot-diff gate.
- The shipped shell contains no Codex or OpenAI product branding. Real provider and model names remain visible only where they identify configured functionality.

## Consequences

The browser now presents a Codex-style desktop hierarchy while continuing to run the existing Harness plugin graph and state owners. Future shell changes should preserve the geometry contract and update the bilingual package documentation when visible layout or copy changes. Codex-only destinations must not be added unless a real Harness capability owns their state and behavior.

## Risks

The available Codex reference material does not expose computed styles or every interaction state, so some non-empty states initially rely on screenshot measurement and the approved shell tokens. Visual acceptance must distinguish intentional DeepSeek branding from layout drift.

Upstream changes to layout, sidebar, conversation, primitives, settings, or tool presentation can conflict with the redesigned renderers. Keeping runtime contracts and plugin registrations intact limits semantic merge conflicts but does not eliminate CSS and component reconciliation.

Font rasterization, browser zoom, operating-system controls, and browser chrome prevent meaningful whole-screen equality with the native Codex application. Acceptance therefore measures the Web application content at a fixed viewport and masks non-product pixels.
