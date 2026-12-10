# OpenRose

An open-source, cross-platform companion app for ROSE / ROSESELSA headphones, built with Native Shell.

OpenRose combines a single TSX interface with a Rust native module for Bluetooth protocols, session management, and cross-device handoff, alongside an Android host library packaged directly into the APK.

## Model-driven headphone controls

OpenRose covers 49 headphone configurations from ROSE / ROSESELSA and builds each device's screen from its capability table rather than hard-coded model checks.

- **Core settings**: per-earbud and case battery, noise cancellation and transparency modes and levels, EQ presets and custom ±6 dB equalizer curves, game mode, multipoint, and audio codec options.
- **More controls**: touch and tap gesture bindings, in-ear detection, voice prompt language and volume, gain level, hearing protection, and find device.
- **Verified writes and diagnostics**: changes are confirmed against what the headphones report back, with a Diagnostics tab showing connection status and the raw packet log.

## Peer-to-peer cross-device handoff

Move your headphones' audio connection between phone and computers without a vendor ecosystem or cloud account.

- **QR device groups**: pair devices with a one-time QR code; each device authenticates peers with its own cryptographic key.
- **LAN and across networks**: devices connect over QUIC directly on a local network or across networks through NAT traversal and relays.
- **Safe switching**: supports both reconnect mode (preserving LDAC where multipoint conflicts with it) and multipoint mode, automatically reconnecting the previous holder if the target fails to take over.
- **Always ready on desktop**: closing the window keeps OpenRose in the system tray so you can pull the headphones to the computer at any time.

## Android experience and optional HyperOS integration

OpenRose works on any Android phone with a foreground service that keeps the single control connection alive, updates battery and ANC state in place in the notification shade, and opens a translucent Quick Panel sheet on Android 12 and newer.

On HyperOS with LSPosed, an optional module shipped inside the same APK integrates ROSE headphones directly into the system UI without opening a competing Bluetooth control link:

- **Wake on connect**: wakes OpenRose as soon as headphone audio connects.
- **Super Island**: shows a live island on connect with battery and noise control status.
- **System headset UI**: presents real battery and noise control state in the system Settings headset page, Device Center, and Xiaomi band headset controls.

OpenRose is an independent community project and is not affiliated with ROSE or ROSESELSA.

[Website](https://dohex.github.io/OpenRose/) · [GitHub repository](https://github.com/DOHEX/OpenRose)
