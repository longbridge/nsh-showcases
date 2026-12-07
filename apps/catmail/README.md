# catmail

A fast, local-first, cross-platform email client written in Rust.

catmail is built with Native Shell for Linux (GTK 4), macOS (AppKit), and Windows (Win32), rendering sanitized message bodies in the system WebView without bundling Electron. Closing the window releases window and WebView memory while continuing to sync quietly in the background.

![catmail three-pane workspace in dark mode showing unified All Inboxes, accounts, Gmail labels, message list, and reader](preview0.png)

## Local-first and offline-ready

All mail is stored in a local SQLite database so you can read, search, and organize without an internet connection. Message bodies are prefetched in the background within a daily budget, full-text search supports English, Chinese, Japanese, and Korean, and offline changes queue locally and replay to the server once you reconnect.

## Private and secure by default

catmail has no servers, no accounts of its own, and no tracking. Passwords and OAuth refresh tokens stay in your system keyring and never enter SQLite. Message HTML and stylesheets are sanitized before display with scripts disabled and remote images blocked until you ask to show them. Syncing and reading are strictly read-only on the server, and interrupted sends are never retried automatically behind your back.

## Focused desktop workflow

- **Unified inbox and accounts**: Works with standard IMAP and SMTP servers, browser-based OAuth 2.0 for Google and Microsoft accounts, native Gmail labels, multiple sending identities, local filtering rules, and sender blocking.
- **Rich reading and writing**: Three-pane layout, dedicated rich-text composer with inline images, keyboard navigation, real-time IMAP IDLE notifications, system tray unread counts, and in-app updates.
- **Terminal theme import**: Import color schemes directly from Alacritty, kitty, Ghostty, WezTerm, Windows Terminal, iTerm2, and more.

![catmail three-pane workspace in light mode](preview1.png)

## Desktop app, CLI, and AI agents on one mail store

Alongside the desktop app, catmail shares the same local mail store with a full-featured command-line interface (with JSON output for scripting) and a built-in local Model Context Protocol (MCP) server. The MCP server is off by default, listens only on localhost, scopes each access token to chosen accounts and permission tiers (from read-only to drafting and sending), and requires confirmation before sending by default.

[Website](https://catmail.yangkx.net/) · [GitHub repository](https://github.com/yangkx1024/cat-mail)
