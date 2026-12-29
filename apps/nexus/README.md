# Nexus

**Your Emby and Jellyfin libraries on one home screen.**

Nexus is a native desktop media client for Emby and Jellyfin built with Native Shell (TSX interface with Rust native extensions and libmpv playback) for Windows and Linux.

![Nexus home screen with Continue Watching and media libraries](preview0.png)

## Cross-server browsing and smart routing

- **Unified home screen**: Combine Continue Watching, Next Up, recent additions, and libraries across Emby and Jellyfin servers, or switch back to a single server at any time. If one server goes offline, you can keep browsing the others and retry only the failed connection.
- **Unified search**: Search across all servers or just the active one. Nexus groups matches using TMDB, IMDb, and TVDB IDs while keeping every source selectable.
- **Version and route selection**: Compare video quality, audio tracks, and subtitles, pin preferred versions, and configure multiple LAN and reverse-proxy routes per server with parallel latency testing and identity verification.

![Series detail view with episode list, playback options, cast, and media specs](preview1.png)

## Native HDR playback and video enhancement

- **Hardware-accelerated libmpv output**: On Windows x64, D3D11 and DirectComposition pair with a 10-bit DXGI swap chain for HDR10 (PQ / BT.2020) output. On Linux Wayland, color-managed compositors can receive PQ video on a dedicated DMA-BUF surface while keeping GTK controls in SDR, with X11 fallback supported.
- **Real-time RIFE AI frame interpolation**: Choose between Off, Native Smooth, and RIFE AI interpolation (2× source frame rate or 60 fps target) backed by TensorRT, NCNN Vulkan, OpenVINO, or DirectML, with automatic fallback during sustained frame drops.
- **49 bundled shaders and 8 presets**: Switch presets such as RAVU-Zoom, FSRCNNX, ArtCNN, and Anime4K during playback with keyboard shortcuts, build custom shader pipelines, or point Nexus to an existing mpv configuration directory.

![Fullscreen video playback with subtitles, timeline, and real-time playback statistics](preview2.png)

## Playback workflow, danmaku, and tracking

- **Episode flow**: Select embedded or external subtitles, switch audio tracks, jump between chapters, skip intros and credits when segment markers are provided, and customize next-episode countdowns.
- **Danmaku**: Match episodes automatically or manually with DanDanPlay.
- **Watch history sync**: Connect Bangumi, AniList, or MyAnimeList with configurable completion thresholds and a local retry queue for offline submissions.

[GitHub repository](https://github.com/MareDevi/nexus)
