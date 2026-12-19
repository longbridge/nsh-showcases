# Waveform Viewer

**An offline oscilloscope waveform viewer for macOS, Windows and Linux, built with Native Shell and Rust.**

Waveform Viewer opens multi-channel CSV captures and converts them into a disk-backed `.wfm` format with an M4 min/max pyramid. The native desktop interface keeps large recordings responsive by querying only the visible time window and rendering cached waveform tiles with an oscilloscope-style layout.

![Waveform Viewer showing seven stacked channel lanes on a dark background](preview0.png)

## Explore large waveforms smoothly

Wheel zoom moves from a full capture view down to individual nanosecond-scale pulses, drag panning slides across the recording, and box zoom selects a specific region. Per-channel auto-range and a reset view make it easy to switch between overview and detail. Cached tiles and adaptive preview rendering keep zooming and panning fluid even on captures with hundreds of millions of samples.

![Waveform Viewer zoomed into nanosecond-scale pulses across seven channels](preview1.png)

## Measure and annotate

- **Measurement cursors**: add horizontal and vertical cursor lines with voltage, time interval, and frequency readouts.
- **Automatic measurements**: calculate Vpp, Vmax, Vmin, Mean, RMS, Frequency, and Duty for the visible range of each channel.
- **Sketch annotations**: right-click the waveform to add text, time ranges, rectangles, ellipses, arrows, and freehand pen marks with a color palette, undo, editing, and deletion.
- **Library management**: organize captures with rename, upload time, tags, remarks, retry, and delete actions.

## Built for oscilloscope workflows

Up to seven channels can be displayed in separate stacked lanes or combined in a merged view. Channels follow a Tektronix-inspired color order with theme-aware contrast, and lanes can be reordered, resized, renamed, hidden, or merged. The interface supports light, dark, and system appearance, with an English and Simplified Chinese UI that remembers the last selected language.

![Waveform Viewer in light theme showing seven channel lanes](preview2.png)

[Waveform Viewer on GitHub](https://github.com/weiwangfds/waveform-viewer)
