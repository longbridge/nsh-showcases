# Kumu

Kumu is a native macOS workspace for running several terminal AI coding agents at the same time. Each agent keeps its own terminal UI in its own pane or tab, and every project's agents, statuses and results stay in a single window.

![The Kumu window with a project sidebar, live agent status list and panes running Claude Code, Codex and OpenCode](preview0.png)

## Many agents, one window

Kumu runs Claude Code, Codex, OpenCode, Antigravity, Cursor CLI, Pi, Oh My Pi and Grok Build next to each other. Panes split right or down into any grid, and every project has its own tabs. Each pane is a real terminal rather than a reimplementation, so each agent's keyboard shortcuts, approvals and interactive prompts behave exactly as they do in the terminal, while the pane header shows the agent, its working directory and what it is currently doing.

## Know which agent needs you

A sidebar aggregates every running agent across all projects and orders them by priority: agents waiting for confirmation and agents that failed rise to the top. Clicking an entry jumps straight to that pane. When a background agent finishes or asks for approval, Kumu posts a macOS notification, so several parallel agents no longer mean hunting through tabs.

## Agents that work together

A small bundled CLI and a set of Skills let one agent act on the panes around it: read a neighboring pane's output, split a new pane for another agent, hand it a task, wait for the result, or ask one agent to review another's work. The tooling only appears when an agent asks for it, so it costs no context in ordinary conversation.

## Artifacts instead of terminal walls of text

Plans, reports and HTML prototypes published by agents are collected in an Artifacts drawer. Markdown is typeset with native tables and diagrams, HTML prototypes run in an embedded web view that can be interacted with directly, and every artifact can be reopened or replaced by the agent that produced it.

## Projects, sessions and review

Projects switch without interrupting background processes, and after a restart Kumu restores the window layout, split ratios and each agent's previous conversation. Git branch overview, commit history and line-level diffs are built in; a comment on any diff line travels to the chosen agent pane together with the file name, line number and surrounding code. Worktrees can be created per branch so parallel agents work in isolated directories, and cleaned up safely afterwards.

## Native, local, private

Kumu is built in Rust with GPUI and libghostty, with no Electron runtime. State lives in a local SQLite database, and code and conversations are never uploaded. The interface, including the workspace sidebar and panes, settings, command palette, dialogs, toasts and onboarding, is built with Native Shell.

[GitHub repository](https://github.com/yankewei/kumu)
