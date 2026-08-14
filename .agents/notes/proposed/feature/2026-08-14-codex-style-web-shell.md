# Agent Note: Codex-style desktop Web shell

Status: proposed

English | [中文](2026-08-14-codex-style-web-shell.zh.md)

## Problem

The shipped Web application exposes the complete Harness browser feature set, but its visual hierarchy and interaction layout differ from the Codex desktop application. The requested product keeps DeepSeek Harness branding and behavior while presenting the browser application through the Codex desktop information architecture and visual language.

A visual-only replacement can break behavior when it bypasses the client plugin roster, replaces registered slots with disconnected mock components, or duplicates Session and RPC state in a second frontend. The redesign needs a measurable visual target and must preserve every existing browser capability.

## Proposal

Rebuild the desktop Web shell inside the existing Vite, React, CSS Modules, Cordis client plugin, and slot architecture. Keep the host packages, RPC methods, Session events, client runtime stores, plugin roster, and business component behavior unchanged. Replace the layout composition and visual presentation of the sidebar, conversation frame, composer, details panel, settings chrome, overlays, and shared controls.

The product remains DeepSeek Harness. The shell uses the shipped DeepSeek name, whale mark, model/provider names, and brand assets. It does not display Codex or OpenAI product branding. Codex is the interaction and visual reference only.

The first release targets desktop browsers. The reference viewport is 1440 × 900 CSS pixels, with supported desktop widths from 1180 pixels upward. Responsive phone and tablet layouts are outside this proposal. Existing narrow-layout behavior remains functional but is not part of pixel-fidelity acceptance.

## Architecture

`@deepseek-ai/dsh-client-ui-layout` continues to own the root slot, layout store, theme presentation, sidebar and details geometry, and panel actions. Its `AppFrame` is rebuilt as the Codex-style three-column frame without changing the `ctx.layout` service or the `sidebar`, `conversation`, `details`, and `shell.overlay` slot keys.

`@deepseek-ai/dsh-client-ui-sidebar` continues to obtain workspaces, Sessions, search, running state, settings actions, and subagent activity through the existing runtime services. Its renderer is reorganized into Codex-style primary navigation, pinned/recent Session groups, project/workspace groups, and the account/help footer.

`@deepseek-ai/dsh-client-ui-conversation` keeps its Session-scoped stores, projection hooks, queue actions, streaming assembly, composer seats, details seats, and empty-state ownership. The redesign changes layout and styling around these registrations without replacing their state owners.

Feature packages keep registering into their current slots. Tool rows, permission prompts, user questions, plans, goals, jobs, skills, subagents, attachments, model selection, deliverables, message feedback, workflows, trajectory views, settings tabs, and plugin configuration remain mounted by the shipped bundle roster.

No second Next.js application, Tailwind layer, shadcn component tree, mock backend, or parallel Session store is introduced. The AI Website Cloner workflow contributes screenshot reconnaissance, per-state specifications, and visual comparison only.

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
| General, model, plugin, locale, theme, and preset settings | Codex-style settings dialog with existing tabs and forms |
| Connection and runtime errors | Existing banner/toast owners restyled in the shell overlay |

## Visual system

The shell uses platform system fonts, a low-contrast neutral sidebar, white conversation canvas, one-pixel neutral dividers, compact 32–36 pixel navigation rows, 7–9 pixel navigation radii, 16–19 pixel composer radii, and restrained shadows. DeepSeek brand color appears in the whale mark, running indicators, selected controls, and model-specific accents rather than replacing the neutral Codex hierarchy.

The reference empty state matches the supplied Codex screenshot in composition: fixed left navigation, centered product prompt, a bottom-centered composer with a workspace cap, and sparse header controls. The conversation state uses a centered readable column, compact collapsible execution groups, Codex-style message actions, and an independently collapsible details column.

Theme tokens remain owned by `ui-theme` and projected by `ui-layout`. Light and dark modes use the same component geometry. Visible strings use the existing locale service; the redesign must not hardcode Chinese into components that currently localize.

## State and error handling

Blank, loading, disconnected, reconnecting, running, queued, steering, approval, question, failed, aborted, and completed states continue to derive from existing runtime snapshots. A visual container may not infer a new business state from DOM presence or duplicate server state in React-local storage.

The details panel remains mounted at zero width when closed so terminal, diff, and trajectory state retain identity. Session switching retains the current layout rule that closes details before rendering a different Session. Sidebar collapse and resize actions continue through `ctx.layout`.

Existing settings validation, plugin load failures, provider configuration errors, permission rejections, retry actions, and connection banners retain their current operations. The redesign changes hierarchy, copy only when required for the DeepSeek-branded Codex presentation, and visual treatment.

## Visual reconstruction workflow

The supplied Codex screenshot is the first authoritative visual reference. Each implemented state receives a 1440 × 900 reference capture, a component specification containing exact geometry and state behavior, and a rendered Harness screenshot. Dynamic content, cursor animation, timestamps, and operating-system browser chrome are masked before comparison.

Pixel comparison is an implementation feedback tool rather than a replacement for interaction tests. Key shell geometry must remain within two CSS pixels of the approved reference. After masking dynamic regions, the visual comparison target is at most two percent differing pixels at a 0.1 per-channel threshold for each approved reference state.

The reference set covers the empty shell, an active streaming conversation, expanded tool details, approval, user question, Session search, workspace selection, general settings, model settings, plugin settings, and dark mode. Missing Codex references use the approved shell tokens and existing Harness behavior until a user-provided screenshot replaces the inferred reference.

## Alternatives considered

**Apply a CSS-only theme to the existing DOM.** This minimizes source changes but cannot reproduce the Codex information hierarchy, composer geometry, details placement, or Session grouping. Complex selectors would also couple the theme to incidental markup.

**Build a separate Next.js clone from the AI Website Cloner template.** This maximizes visual freedom but duplicates the Vite/React/Cordis client runtime, conflicts with the live backend and plugin-loading requirements, and creates a second feature implementation. The template workflow is useful; its scaffold is not.

**Rewrite every client package and business component.** This provides complete DOM control but needlessly replaces tested state owners and makes upstream integration expensive. Rebuilding the shell and restyling existing business renderers provides the required fidelity with a smaller regression surface.

## Acceptance criteria

- The Web application displays the approved DeepSeek-branded Codex-style desktop shell at the 1440 × 900 reference viewport.
- All entries in the shipped `dsh-web-app` browser plugin roster remain mounted and usable through the redesigned interface.
- RPC methods, Session event types, slot keys, client runtime stores, permission semantics, queue semantics, and plugin configuration formats are unchanged.
- Existing keyless Web unit, snapshot, and E2E coverage for the affected client packages passes after obsolete geometry assertions are updated to describe the approved layout.
- New interaction tests cover primary navigation, Session selection, sidebar collapse, details open/close, composer states, settings navigation, overlays, keyboard focus, and the reference visual states.
- The relevant typecheck, lint, build, documentation checks, changed-package tests, and assembled Web smoke tests pass.
- No Codex or OpenAI product name or logo appears in the shipped DeepSeek Harness shell; real provider and model names remain visible where they identify configured functionality.

## Risks

The available Codex reference material does not expose computed styles or every interaction state, so some non-empty states initially rely on screenshot measurement and the approved shell tokens. Visual acceptance must distinguish intentional DeepSeek branding from layout drift.

Upstream changes to layout, sidebar, conversation, primitives, settings, or tool presentation can conflict with the redesigned renderers. Keeping runtime contracts and plugin registrations intact limits semantic merge conflicts but does not eliminate CSS and component reconciliation.

Font rasterization, browser zoom, operating-system controls, and browser chrome prevent meaningful whole-screen equality with the native Codex application. Acceptance therefore measures the Web application content at a fixed viewport and masks non-product pixels.
