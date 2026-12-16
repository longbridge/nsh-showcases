# BetterMac

**A lightweight, open-source macOS utility combining window control, external mouse enhancement, and a leader-key quick launcher.**

BetterMac is a standalone macOS app built with Native Shell (TSX UI paired with a Rust native extension for system event handling). It stays out of the way in the menu bar during daily use, shows in the Dock while its settings window is open, and adapts automatically to macOS Light and Dark appearance with a monochrome Liquid Glass design.

![BetterMac overview showing real-time engine status, module toggles, and permission indicators](preview0.png)

## Window Control & Edge Snapping

- **Move and resize from anywhere**: Drag or hover-slide any window using configurable modifier keys without aiming for the title bar or thin window edges. Hold Shift while moving to switch smoothly into resizing, and press Escape at any point to cancel and restore the original frame.
- **Smart corner resize & snapping**: Automatically picks the nearest corner for two-axis resizing, snaps windows to left/right halves, quarters, or full usable screen area when dragged toward screen edges with live previews, and respects full-screen apps, games, and per-app exclusions.

![BetterMac Window Control view with interactive drag and corner-resize diagrams](preview1.png)

## External Mouse Enhancement

- **Independent from Trackpad and Magic Mouse**: Automatically distinguishes external scroll wheels so native Trackpad natural scrolling stays untouched, while letting you reverse vertical and horizontal mouse scrolling independently.
- **120Hz smooth scrolling & precision controls**: Offers Crisp, Balanced, Silky, and Custom smooth-scroll profiles, Shift horizontal scroll, Option fine-grained scrolling, pointer acceleration/speed adjustments, and hardware double-click debouncing.
- **Four-way gestures & button remapping**: Hold Control with right-click drag for Mission Control, App Expose, and Space switching, and remap mouse side and middle buttons with per-app exclusion lists.

![BetterMac Mouse Enhancement view showing 120Hz smooth scroll curve and pointer tuning options](preview2.png)

## Leader-Key Quick Launcher & Floating HUD

- **Direct keyboard navigation**: Use Space, Caps Lock, Right Option, or Right Command as a leader key to launch, focus, or hide apps, open folders, visit websites, or trigger local actions, with multi-level groups and sticky sub-key waiting.
- **Typing-safe detection**: Built-in typing cooldown and release tolerance prevent missed spaces during fast typing, while passing through system shortcuts and canvas pan-drag combinations cleanly.
- **Floating Liquid Glass HUD**: Holding the leader key reveals a centered, non-focus-stealing key-hint panel across Spaces with native app and folder icons, group breadcrumbs, and keycaps.

![BetterMac Quick Launcher settings with leader-key selector and Tap-Hold anti-misfire timeline](preview3.png)

![BetterMac floating Liquid Glass launcher HUD showing a two-level Space to F folder group](preview4.png)

[GitHub repository](https://github.com/yee94/BetterMac)
