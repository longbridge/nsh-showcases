<!-- Keep the section that matches your submission and delete the other. -->

## App

Describe the product, the platforms it ships on, which of its UI Native Shell renders, and its current implementation status.

- [ ] The app is a complete, usable product and the screenshots are polished (see [Acceptance](https://github.com/longbridge/nsh-showcases/blob/main/CONTRIBUTING.md#acceptance)); maintainers may decline apps that are not.
- [ ] Used a lowercase kebab-case folder and matching manifest `id`.
- [ ] Provided `author`, `website`/`source`, `platforms` (from `iOS`, `Android`, `macOS`, `Windows`, `Linux`, `Web`) and an English `description` within 280 weighted characters.
- [ ] Committed one to three preview images in the app folder; `previews` contains only local filenames.
- [ ] Screenshots are clear and tidy: complete desktop windows with all four corners and edges, full phone screens with the status bar, or a page's full viewport.
- [ ] Any app README is product-only, at most 10 KB, and only links to the exact official website or GitHub repository. No installers, commands, scripts, or other links.
- [ ] Left Featured selection, first inclusion time, and Stars metadata to maintainers/automation.
- [ ] Ran `bun test` and `bun run validate`.

Every merged app PR is listed in App Stories; submissions that do not meet the acceptance bar are declined. Maintainers select and periodically adjust Featured placement; it is not guaranteed.

## Directory entry

Describe the project, what it adds to Native Shell apps, and which Native Shell version it works with.

- [ ] Added only `directory/<id>/manifest.json`, with a lowercase kebab-case folder and matching `id`.
- [ ] Provided `author`, a public `https` `source`, a `category` (`library`, `component`, `template` or `tool`) and an English `description` within 280 weighted characters.
- [ ] Left `publishedAt` confirmation and Stars metadata to maintainers/automation.
- [ ] Ran `bun test` and `bun run validate`.
