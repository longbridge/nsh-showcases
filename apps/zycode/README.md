# zycode

**A native desktop Agent Development Environment for the zycode ACP coding agent.**

zycode is an open-source desktop workbench built with Native Shell (TSX interface paired with a thin Rust native bridge over the zycode client and protocol crates). It connects over local IPC to a persistent per-user background daemon (`zycode-daemon`) that runs the standard Agent Client Protocol (ACP) coding agent across macOS, Windows, and Linux.

![Agent Chat in Paper & Ink Light appearance, with collapsible reasoning, Markdown code blocks, workspace trust indicators, and Git worktrees](preview0.png)

## Persistent daemon & streaming workspace

- **Long-lived sessions**: A single per-user daemon owns running agent sessions, so detaching or closing the window leaves active turns alive and reattaching recovers missed events seamlessly.
- **Readable conversation flow**: Streamed Markdown replies render with Inter and OpenMono typography, syntax-highlighted code blocks, and collapsible reasoning disclosures.
- **Mid-turn steering & side chat**: Sending a message while the agent is busy queues a mid-turn steer, and the `/btw` side drawer lets you ask quick read-only questions without interrupting the main conversation.

![Diff Reviewer showing a side-by-side split diff for a trusted workspace in Light appearance](preview1.png)

## Trust-gated Diff Reviewer & worktrees

- **Fail-closed Project Trust**: Workspaces remain untrusted with zero Git subprocesses spawned until you explicitly grant trust, and content fingerprints invalidate trust when project-supplied extensions, prompts, or skills change.
- **Built-in Diff Reviewer**: Once a workspace is trusted, inspect staged or unstaged changes in split or unified layouts with hunk navigation, collapsible file sections, inline review notes, and one-click handoff to external editors.
- **Worktree management**: List, create, and clean up Git worktrees right from the sidebar alongside active sessions and persisted JSONL conversation history.

![Agent Chat in Paper & Ink Dark appearance showing multi-turn test follow-ups and workspace sidebar](preview2.png)

## Tool approvals, permission modes & shared ecosystem

- **Human-in-the-loop Approval Center**: Inspect full, unclipped JSON tool payloads before execution and respond with Allow Once, Allow Always, or Reject, backed by single-winner arbitration and a resolved decision log.
- **Explicit permission modes**: Choose between `ask` (permission by tool declaration), `auto` (guards what a call writes or runs rather than what it reads or sends; it is not a sandbox), and `always-approve` (confirmed before saving as a default; untrusted workspaces still start new sessions in `ask`).
- **Paper & Ink appearance & shared home**: Switch between System, Light, and Dark palettes, manage model setup and daemon lifecycle controls, and share configuration and session history with the `zypi` terminal UI, the VS Code extension, and other ACP clients.

![Settings view in Dark appearance showing Paper & Ink theme selection, model summary, Project Trust Management, and daemon controls](preview3.png)

[Website](https://zycode.dev) · [GitHub repository](https://github.com/zy1233/zycode)
