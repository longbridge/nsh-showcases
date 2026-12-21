<img src="anna-icon.png" alt="ANNA icon" width="72" height="72" />

# ANNA

ANNA is a local-first native AI orchestration workbench rendered directly with Rust and Native Shell. Instead of juggling scattered terminal tabs or heavy Electron windows, ANNA gives you one calm desktop workspace where a single global orchestrator coordinates parallel AI coding workers across all of your projects.

Explore the live interactive demo at [anna.quair.one](https://anna.quair.one) or inspect the source on [GitHub](https://github.com/villatothesea/anna).

![ANNA main workbench in Stone Light showing the project tree, orchestrator conversation, and debrief pane](preview0.png)

## One Orchestrator, Parallel Isolated Workers

ANNA uses a strict two-layer model: one global orchestrator translates goals into structured round cards, dispatches specialized workers, tracks checklists, and brings back concise handoffs and decision cards when your input is needed.

Every coding worker operates inside its own isolated Git worktree with independent process-tree supervision and port offsets. Multiple agents can implement features, run tests, and review changes side by side without stepping on each other's branches or your main checkout.

![Worker session in Stone Dark displaying a benchmark table, resolved blocker decision card, and expanded active round checklist](preview1.png)

## Built Directly on Native Shell

Every sidebar, virtualized conversation stream, diff viewer, Markdown report, calendar grid, and settings panel is painted directly by Native Shell with no Electron wrapper and no bundled browser engine. Smooth split-pane resizing, crisp typography, and eight natural color themes (Stone, Forest, Ocean, Canyon, Glacier, Twilight, Autumn, and Dune) adapt cleanly across light and dark modes.

## Live Diff Review, Deliverables, and Multi-Channel Releases

When a worker completes a round, ANNA surfaces a unified debrief card alongside the live diff and any generated artifacts such as documents, reports, or web previews. Changes stay staged in isolated worktrees until you approve merging into your integration branch.

For shipping software, the Release Matrix tracks per-channel version watermarks across desktop, web, mobile, and agent-driven channels, aligning each unreleased round card against pending targets so you can preview and trigger coordinated releases in one place.

![Release Matrix in Forest Dark showing channel watermarks and cross-channel release readiness](preview2.png)

## Model Routing and Workspace Governance

Configure which CLI providers and models handle engineering, architecture audits, reviews, and releases from a single Team Matrix. Global orchestration preferences let you choose batch or automatic release cadence, merge policy, and headless UI verification rules so background agents never steal desktop focus.

![Settings Routing panel in Ocean Dark with the Team Matrix and global orchestration preferences](preview3.png)

## Calendar, Audit Ledger, and E2EE Remote Collaboration

A built-in Calendar and Agenda view connects release windows, automated tasks, and conflict checks alongside regional holiday calendars. The Audit Ledger records every tool call, thinking pass, duration, and cache hit across ANNA and every worker for transparent inspection.

![Calendar and Agenda view in Canyon Dark displaying release windows, conflicts, and daily schedule](preview4.png)

![Audit Ledger in Glacier Dark showing filterable tool call traces and cache hit metrics](preview5.png)

ANNA runs locally on your machine and connects optionally to peer desktops and mobile companions over an end-to-end encrypted relay, keeping your repositories, conversations, and approvals under your control while letting you monitor progress and answer decision cards on the go.