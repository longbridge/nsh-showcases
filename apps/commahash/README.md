# CommaHash

**A calm, unified desktop studio for Markdown, MDX, Obsidian notes, and CSV tables.**

CommaHash brings plain-text documents and structured data into one consistent visual language. Built with Native Shell and a safe Rust native extension (`commahash-native`), it opens local folders and individual files natively across Windows, macOS, and Linux with integrated window tabs, keyboard-first navigation, and system-aware Dark and Light palettes.

![CommaHash Reading View in Dark appearance showing Welcome.md with YAML frontmatter properties, an Obsidian tip callout, clickable wikilinks, integrated title-bar tabs, and the vault sidebar](preview0.png)

## Unified Markdown, MDX & Obsidian workspace

- **Obsidian-aware reading & live editing**: Renders YAML frontmatter properties, collapsible callouts, wikilinks, embedded vault images, task checkboxes, pipe tables, and syntax-highlighted code blocks from the same semantic token system.
- **Four focused document modes**: Switch smoothly between **Live** rich editing, **Reading** view, raw **Source**, and paginated **A4 Pages** preview without leaving the current tab.
- **Keyboard-first shell**: Integrated title-bar tabs, resizable vault sidebar with recent files, and a unified Command Palette (`Ctrl+P` / `Ctrl+Shift+P`) keep chrome quiet so the document takes center stage.

![CommaHash CSV Data Table in Dark appearance showing Quarterly Metrics with right-aligned numeric columns, search filtering, sorting, and density controls](preview1.png)

## Native Rust CSV & TSV data studio

- **Built for real datasets**: Backed by a copy-on-write Rust byte arena with multi-core parallel parsing, zero-allocation streaming search, and linear-time numeric radix sorting so large multi-megabyte CSV and TSV files open, filter, and sort smoothly without stalling the interface.
- **Interactive table workflow**: Sort columns by text or numeric value, resize widths, toggle comfortable or compact row density, edit cells inline with delta undo and redo, and add or remove rows and columns cleanly.
- **One visual language**: CSV tables share the exact typography, spacing, soft surfaces, and keyboard conventions as Markdown documents instead of feeling like a separate utility.

![CommaHash A4 Page Preview in Light appearance rendering Architecture Overview.mdx on a print-ready A4 sheet with MDX component preview, running header, margin presets, and DOCX and PDF export controls](preview2.png)

## Print-ready A4 preview & native PDF / DOCX output

- **Realistic A4 pagination**: Inspect exact print layout with configurable Narrow, Standard, and Wide margins, optional running headers and page numbers, explicit page breaks, and zoom controls for both Markdown documents and CSV tables.
- **Off-thread PDF & DOCX generation**: Dedicated native Rust PDF 1.4 and OOXML DOCX writers run off the UI thread with embedded vault images, tables, headings, callouts, and page breaks preserved directly on disk.
- **OS integration**: Register CommaHash as the default desktop handler for Markdown, MDX, Obsidian, and CSV/TSV files with distinct Blue MD and Green CSV file icons, and open double-clicked files directly from cold start.

[GitHub repository](https://github.com/RusticStack/CommaHash)
