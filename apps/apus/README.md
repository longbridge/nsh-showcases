# Apus

Apus is an open-source, native macOS 15+ screenshot and screen recording app built with Rust and Native Shell (NSH). It lives quietly in the menu bar without Dock clutter and puts capture, annotation, offline OCR and QR recognition, scrolling screenshots, screen recording, and floating pins directly on top of your workspace.

![Apus Offline In-Selection OCR and Inline Toolbar](preview0.png)

## Highlights

- **Offline In-Selection OCR & QR Detection**: Local Apple Vision text recognition and barcode/QR detection run in an isolated worker subprocess that exits when idle, letting you select and copy text or act on detected QR codes directly inside the capture overlay and Smart Pin.
- **Crash-Resilient Screen Recording (fMP4 & GIF)**: Powered by ScreenCaptureKit and AVAssetWriter with 10-second periodic movie fragments, H.264 and HEVC encoding up to 120 FPS (ProMotion) with Display P3 support, pause and resume, countdown timer, live microphone level meter, system audio capture, presentation click ripples, Keystroke HUD, and a native AVPlayerLayer timeline trim preview window.
- **Per-Display Retina Capture & Multi-Format Export**: Freezes every connected display at its native backing scale factor with 120fps window and optional Accessibility element snapping, a circular pixel loupe, customizable filename templates, and PNG, JPEG, or WebP export with Display P3 ICC profile support.
- **Inline Frosted-Glass Toolbar & Annotations**: Vector shapes, numbered steps, IME-aware text, spotlight cutouts, Undo/Redo, and 4-way redaction (pixelated mosaic or Gaussian blur in area or brush modes) right beneath the selection.
- **Bidirectional Scrolling Capture**: Background streaming stitcher supporting both downward and upward scrolling with a live side-pane preview.
- **Smart Pin-to-Screen**: Borderless always-on-top reference windows for captures or clipboard images and text, with cursor-anchored zoom, opacity control, click-through mode, direct in-pin OCR and QR actions, and URL scheme triggers.
- **Lean Memory Design**: Bounded image and preview caches, explicit cache eviction on window close, and debounced macOS heap reclamation.

![Apus Recording Preview and Timeline Trim](preview1.png)

![Apus Preferences](preview2.png)

Learn more on the [official website](https://apus.rivus.cc) or explore the [source repository](https://github.com/hengistchan/apus).
