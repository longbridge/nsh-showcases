# Mailstream

A fast, keyboard-first email, chat, and calendar client for Gmail and Outlook, built in Rust with Native Shell.

Mailstream connects directly from your device to Google and Microsoft APIs over HTTPS with no proprietary sync servers or third-party proxies. Its primary interface is written entirely in Rust on Native Shell—using AppKit on macOS, Android views on Android, GTK 4 on Linux, and Win32 on Windows—backed by a shared multithreaded Rust engine and an embedded Turso SQLite cache.

![Mailstream three-pane inbox and conversation reader in light mode on macOS](preview0.png)

## 120 FPS native performance and local-first cache

Mailstream paints immediately from its local Turso SQLite database on launch before hitting the network. Conversation bodies are pre-warmed as you navigate the inbox, and HTML messages render in sandboxed system web views with remote images blocked by default for untrusted senders.

## Direct privacy and local credentials

- **Zero middleman**: Communicates directly with the Gmail API, Microsoft Graph, and Google Chat API over encrypted HTTPS.
- **Local secrets**: OAuth refresh tokens stay in your system keychain or encrypted local storage; no central server sees your credentials or mail.
- **Peer-to-peer device sync**: Optional encrypted sync across your own devices keeps settings, trusted senders, and tags in sync without a hosted account.

## Smart inbox and on-device AI triage

- **Automatic bundles**: Groups Notifications, Newsletters, and Invitations into quiet inbox tiles while keeping personal mail front and center.
- **Waiting on you**: Highlights threads that need your reply, approval, or RSVP in a dedicated triage section.
- **On-device classification**: Runs locally using Apple Intelligence on macOS or local models, syncing tags two-way as native Gmail labels and Outlook categories.

![Mailstream three-pane inbox and conversation reader in dark mode on macOS](preview1.png)

## Unified mail, Google Chat, and multi-account calendar

- **Google Chat**: Browse Workspace spaces and direct messages with threaded replies alongside your mailboxes.
- **Multi-account calendar**: View agendas and day or week timelines across Google and Outlook accounts, create or edit events, RSVP directly from email invitations, and join video calls in one click.
- **Programmable for humans and AI agents**: Shares the same local engine with a structured JSON command-line interface and optional headless daemon for automation.

[GitHub repository](https://github.com/taooceros/mailstream)
