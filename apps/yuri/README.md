# Yuri

**An open-source native cross-platform workspace for OpenCode, built with Native Shell and Rust.**

Yuri provides a unified client across macOS, Windows, iOS, and Android, paired with a self-contained Linux host. Rather than wrapping a browser runtime, its desktop and mobile interfaces run on Native Shell with native AppKit, Win32, UIKit, and Android rendering alongside a Rust data plane and private relay.

In local single-instance benchmarks on Apple Silicon, the native macOS build ships as a ~46 MB installer, reaches core ready in ~210 ms from a cold start, and peaks around 454 MB of memory while running 20 concurrent agent sessions.

![Yuri macOS desktop workspace with project sidebar, multi-turn agent conversation, and syntax-highlighted Git diff review](preview0.png)

## Workspace, Diffs & Themes

- **Project-scoped sessions**: Organize conversations by repository and Git worktree, switch between active sessions smoothly, and inspect multi-hunk syntax-highlighted diffs with inline staging and commit controls.
- **Built-in preview & customization**: Preview local web output alongside agent threads and switch across 20+ light and dark themes, including Cursor, Tokyo Night, Vitesse, Nord, and custom theme definitions.
- **Multi-provider OpenCode support**: Work with multiple model providers, specialized agents, skills, slash commands, and MCP integrations from one interface.

## Multi-Device & Remote Hosts

- **Direct SSH & encrypted Relay**: Connect to Linux, Windows, or GPU servers over SSH direct tunnels, LAN QR pairing, or an end-to-end encrypted Rust Relay.
- **Host-authoritative execution**: Files, repositories, and sessions stay on the target machine without local repository cloning or chat duplication.

![Yuri Bots view with WeChat and WeCom assistant channels, session receipt cards, and scheduled task cards](preview1.png)

## IM Assistants & Scheduled Tasks

- **Messaging channel integration**: Assign tasks and receive session receipt cards through WeChat, WeCom, Feishu, and DingTalk with persistent assistant memory.
- **Automated schedules**: Configure daily, weekly, one-off, or Cron schedules to run recurring checks, digests, and maintenance workflows with execution history.

![Yuri Schedule view listing recurring daily and weekly automated agent tasks](preview2.png)

## Native Mobile Companion & Usage Tracking

- **iOS and Android clients**: Browse local and remote projects, swipe to pin or archive sessions, dictate messages with hold-to-talk voice input, and follow active progress via Dynamic Island and Apple Watch alerts.
- **Spend and quota visibility**: Track multi-provider spend, token consumption, activity heatmaps, and rate-limit quotas directly in the app.

![Yuri iOS Projects view showing pinned and active sessions with Liquid Glass bottom navigation](preview3.png)

![Yuri iOS Usage and Limits view displaying multi-provider spend, token breakdown, and yearly activity heatmap](preview4.png)

[Website](https://useyuri.top) · [GitHub repository](https://github.com/yee94/yuri)
