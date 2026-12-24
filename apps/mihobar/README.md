# MihoBar

MihoBar is a macOS menu bar client for the mihomo proxy core. A small panel covers everyday switching, and a full dashboard opens only when you need it. The interface is written in Rust with Native Shell.

## The panel

Click the cat in the menu bar to change the proxy mode, profile, system proxy and TUN mode, watch current traffic, and pick a node in each proxy group after testing its latency.

![The MihoBar panel with traffic, proxy settings and proxy groups](preview2.png)

## The dashboard

- **Connections:** sort, group, search, pause and close live connections.
- **Usage:** see traffic by device, inbound user, host, outbound or process over a chosen time range. The history stays on your Mac.
- **Logs and rules:** read the app's and the core's logs together, and turn individual rules on or off.
- **Override:** lay your own DNS settings and rules over any profile without changing the profile itself.

![Editing an override as YAML in the dashboard](preview1.png)

The dashboard runs as its own process, so closing its window returns its memory to the system.

## On your Mac

- Optional leak protection blocks internet access while the core is not running.
- Profiles can switch with the Wi-Fi network you join.
- English and Simplified Chinese, in light and dark mode.

[Source on GitHub](https://github.com/leeechsh/MihoBar)
