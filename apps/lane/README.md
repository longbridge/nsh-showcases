# Lane

**A native desktop multi-agent visual design IDE for macOS, Windows, and Linux.**

Lane pairs a Rust core with a Native Shell desktop interface (native AppKit, Win32, and GTK4 widgets) and the Agent Client Protocol (ACP), with no Electron or Node runtime. Each project is stored as plain readable HTML screens, W3C DTCG JSON design tokens, Markdown guidelines, and local assets.

![Lane Dark mode workspace showing the Relay project with live Web and iOS frames, AI design audit chat, and the OKLCH Theme inspector with WCAG contrast ratios](preview0.png)

## Native multi-frame canvas and Live Preview

- **Live native webview artboards**: Render Web and mobile screens side by side on a zoomable canvas backed by native platform webviews (WKWebView on macOS, WebView2 on Windows, WebKitGTK on Linux) with GPU-cached thumbnails, device chrome, and instant Light and Dark switching.
- **Full-size Live Preview**: Step into any screen at 100% scale to inspect responsive layouts, test interactive states, switch viewport presets, and toggle themes without leaving the workspace.
- **Direct visual inspection**: Pick live DOM elements right on the canvas, edit text inline, inspect the layer tree, and save reusable HTML component fragments to insert across frames.

![Lane Live Preview in Dark mode rendering a full-size 1440x900 interactive Web screen with viewport, zoom, and theme controls](preview1.png)

## Multi-agent Squad, Race Board, and Blind Arena

- **Built-in ACP agent support**: Drive design exploration and audits with Antigravity, Claude Code, Codex, Grok Build, OpenCode, Pi, or any custom ACP agent.
- **Parallel Squad workflows**: Run multiple agents across frames simultaneously with live canvas cursors, skill auto-discovery, and durable SQLite chat history with full-text search.
- **Race Board and Blind Arena**: Pit multiple agents or models side by side on the same screen prompt with live step telemetry, WCAG audit badges, optional Blind Arena model masking, and shareable Race Card PNG exports.

![Lane Race Board in Dark mode configuring a side-by-side Antigravity and Claude Code comparison with Blind Arena masking](preview2.png)

## Design systems, Figma roundtrip, and code export

- **OKLCH tokens and Rust audits**: Manage Light and Dark W3C DTCG tokens directly in the Theme inspector with live WCAG contrast checks, icon checks, and layout audits.
- **Figma and multi-format export**: Import frames and tokens from Figma URLs, pasted Figma SVG/JSON, or local HTML and CSS token files. Export standalone offline HTML prototypes, pure-vector Figma SVG, React with Tailwind v4, SwiftUI views, PNG snapshots, and design tokens in CSS, Tailwind, W3C DTCG, SwiftUI, and Figma Variables JSON.
- **Local repo sync and MCP**: Link any Lane project to a local Git repository to pull brand tokens and export components directly into your codebase, or connect external coding agents through Lane's built-in loopback MCP server.

![Lane Light mode workspace showing the Relay Web and iOS frames, DOM layer tree, and Frame and Appearance Properties inspector](preview3.png)

[GitHub repository](https://github.com/phgoff/lane)
