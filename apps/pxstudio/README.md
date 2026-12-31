# PXStudio

PXStudio is a desktop app for logic analyzer and oscilloscope work: capture signals, look at them, measure them and decode the protocols on the wire. It is a rewrite of PXTOOL, a Qt app based on DSView, built with Native Shell. The capture core stays in C/C++, app and session state live in Rust, and the whole interface is TSX with nsh-shadcn components.

![Decoded I²C, UART, SPI and CAN-FD rows under the waveform, with the Decoders panel](preview0.png)

## Capture

Pick a device, a work mode, a sample rate and a buffer depth from one toolbar, then run a single, repeated or rolling capture. A built-in Demo Device generates protocol traffic, so every feature can be tried without hardware. Triggers come in Simple, Advanced and Serial forms for both logic and oscilloscope modes.

## Waveforms

Waveforms are drawn by a GPU renderer, so panning and zooming stay smooth on captures with hundreds of thousands of samples. Channel headers set color, name and edge triggers. Panels can be dragged, split and rearranged, and the layout is saved.

## Measure

Drop cursors on the waveform to read the time between them, the frequency and the sample count, and count rising and falling edges on any channel. With floating measurement on, pointing at a pulse shows its width, period, frequency and duty cycle.

![Two cursors with edge counts in the Measure panel, light theme](preview1.png)

## Decode

More than 200 protocol decoders run as native C plugins, with no Python runtime: I²C, UART, SPI, CAN-FD, 24xx EEPROM and many more, stacked when one protocol rides on another. Decoded rows sit under the waveform, and the protocol list is virtualized, pages its rows from Rust on demand, and supports search and export even with millions of rows.

## Work with AI tools

A local MCP server lets AI coding tools such as Claude Code, Codex and OpenCode read the app's logs and waveform analysis. The MCP panel shows the server state and every recent call.

![The MCP panel with the local server running](preview2.png)

## Everything else

- Open and save DSL capture files, export data, and import 13 file formats.
- A log panel with level filters, search and export.
- English and Simplified Chinese.
- Light and dark themes that follow the system.
- Starts in about a quarter of a second on macOS and ships at roughly a third of PXTOOL's size.

[GitHub repository](https://github.com/zhaiyjgithub/pxstudio)
