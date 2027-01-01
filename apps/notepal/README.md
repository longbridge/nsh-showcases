# NotePal

NotePal is a private note and file sharing web application written in Rust and compiled to WebAssembly with Native Shell. Compose Markdown or rich text, attach a file in the same envelope, and share it either through a zero-backend browser link or a self-hosted server with expiring, one-time, and password-protected links.

![Compose workspace with the rich text editor, attached YAML file, burn-after-reading toggle, and expiration controls](preview0.png)

## One envelope for text and files

Switch freely between Markdown (with live preview) and a formatting rich text editor without losing structure, and optionally attach a file to travel alongside the note. Every surface shares a consistent 800 px reading column, English and Simplified Chinese localization, light/dark/system color modes, and five accent themes.

## Zero-backend or self-hosted sharing

Use NotePal directly in the browser with no server: notes and small attachments are compressed and optionally encrypted with a passphrase inside the URL fragment so the payload never leaves the browser. When signed in to a self-hosted instance, publish cloud links backed by random 256-bit tokens with configurable lifetimes (1 hour to 30 days), optional Argon2id passwords, and burn-after-reading delivery.

![Dark-mode recipient view displaying a formatted Markdown runbook, syntax-colored YAML block, and downloadable attachment](preview1.png)

## Focused recipient reading and link management

Recipients open a dedicated, lightweight reader bundle tailored to reading formatted text, copying content, and downloading attachments without loading editor code. In self-hosted workspaces, the Shared links view tracks active expirations and protection states while storing only hashed tokens, letting you revoke access at any time, alongside scoped publish-only API keys for CLI workflows.

![Shared links list showing active notes and files with one-time download, burn-after-reading, password-protected badges, and revocation controls](preview2.png)

[Live demo](https://honsunrise.github.io/notepal/) · [GitHub repository](https://github.com/honsunrise/notepal)
