# Diving

Diving Desktop is a native workbench for exploring container images layer by layer, built in Rust with Native Shell for macOS, Windows and Linux. It reads images straight from Docker Hub, ghcr.io, quay.io and private registries, from local Docker, Podman and Apple Container runtimes, or from tar and OCI layouts, without needing a Docker daemon.

![Layer timeline and file tree](preview0.png)

## Layers and files

The layer timeline lists every Dockerfile step with its size, newest first or oldest first. Selecting a layer shows its command in an inspector and a virtualized file tree with added, modified and removed badges, permissions, owners and sizes, plus filters by size and keyword and a trace of one path across all layers.

## Where the space goes

An interactive squarified treemap of the final filesystem is colored by the layers that contributed most, with click-to-drill-down breadcrumbs and a sortable table view.

![Interactive treemap](preview1.png)

## Findings

Ranked cards estimate savings from wasted bytes written in one layer and deleted or overwritten in another, cross-layer duplicates, package manager caches and unstripped binaries. Diving also flags leaked secret files, tokens in small config files, credentials in environment variables and labels, risky permissions and glibc or musl mismatches, and reconstructs the Dockerfile from image history.

![Findings and reconstructed Dockerfile](preview2.png)

## Image diff

Compare two tags, local builds or architectures side by side: matched layers, directory deltas, added, removed and resized files, configuration and runtime parity, and new or resolved findings.

![Image diff](preview3.png)

## File preview

Open files inside any layer: images, SVG, nested archives, ELF, Wasm, SQLite and other structured binaries, fonts, PDF and hex dumps, with automatic formatting for minified JSON, JavaScript, CSS and HTML.

![File preview](preview4.png)

## Local images and registries

Browse and delete local Docker, Podman and Apple Container images, and configure per-registry credentials, tokens, headers and TLS rules for private registries.

![Local image picker](preview5.png)

[GitHub repository](https://github.com/vicanso/diving-rs)
