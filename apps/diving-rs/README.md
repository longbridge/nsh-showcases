# Diving

Diving is a workbench for exploring container images layer by layer, built in Rust with Native Shell. The same interface runs as a native app on macOS, Windows and Linux, and in the browser. It reads images straight from Docker Hub, ghcr.io, quay.io and private registries without needing a Docker daemon. The desktop app also opens images from local Docker, Podman and Apple Container runtimes, and from tar and OCI layouts.

![Layer timeline and file tree](preview0.png)

## Layers and files

The layer timeline lists every Dockerfile step with its size, newest first or oldest first. Selecting a layer shows its command in an inspector and a virtualized file tree with added, modified and removed badges, permissions, owners and sizes, plus filters by size and keyword and a trace of one path across all layers.

## Where the space goes

An interactive squarified treemap of the final filesystem is colored by the layers that contributed most, with click-to-drill-down breadcrumbs and a sortable table view.

![Interactive treemap](preview1.png)

## Findings

Ranked cards estimate savings from wasted bytes written in one layer and deleted or overwritten in another, cross-layer duplicates, package manager caches and unstripped binaries. Diving also flags leaked secret files, tokens in small config files, credentials in environment variables and labels, risky permissions and glibc or musl mismatches, and reconstructs the Dockerfile from image history.

![Findings](preview2.png)

## Image diff

Compare two tags, local builds or architectures side by side: matched layers, directory deltas, added, removed and resized files, a highlighted Dockerfile diff, configuration and runtime parity, and new or resolved findings.

## File preview

Open files inside any layer: images, SVG, Markdown, nested archives, ELF, Wasm, SQLite and other structured binaries, fonts, PDF and hex dumps, with automatic formatting for minified JSON, JavaScript, CSS and HTML.

## Local images and registries

On the desktop, browse and delete local Docker, Podman and Apple Container images, and configure per-registry credentials, tokens, headers and TLS rules for private registries.

[GitHub repository](https://github.com/vicanso/diving-rs)
