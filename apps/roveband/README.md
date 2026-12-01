# Roveband

Roveband is a world radio receiver built as an instrument. An orthographic Natural Earth globe is the tuner: drag it by longitude, tap a city, or turn the shuffle knob and let the world spin until it settles on a station. It plays live stations from the Radio Browser directory, keeps favorites and history on the device, and needs no account. It is a standalone Native Shell (NSH) app written in one TypeScript codebase and rendered with each platform's native views on iOS, Android and macOS.

![The Discover screen on macOS: the globe tuner centered on Paris, the band rail below it, and FIP playing with nearby channels on the right](preview0.png)

## Highlights

- **Globe tuner**: Natural Earth coastlines projected at about 60 fps. In dark mode GPU shaders light the sea and its glint, the atmosphere, clouds that turn with the globe, and night and twilight where the real sun puts them now; light mode keeps a paper atlas under the same light. Drags follow the finger, a throw coasts onto the nearest station, and arrow keys and screen readers step through the band.
- **Shuffle knob**: Turn the tuning knob and the globe makes an extra lap before it decelerates onto a random city.
- **Real stations**: 37 curated HTTPS streams across six continents, plus live search and browsing by country through Radio Browser with server failover and caching. On first launch Roveband tunes the station nearest to you.
- **One stream state**: Every player surface agrees: amber while connecting or buffering, sage on air, red with the reason and a retry on failure.
- **Player**: A live spectrum decoded from the stream itself, the track now playing, the station's local time and weather, previous and next, volume and a sleep timer.
- **Background audio**: Keeps playing with the screen locked, shows the station and track in Control Center, Now Playing or the Android media notification, resumes after interruptions and reconnects a dropped stream, powered by a native Rust module.
- **Live Activity**: On iPhone the station appears on the lock screen and in the Dynamic Island as a record in its cover colors.
- **Native on every platform**: A Liquid Glass tab bar on iOS 26, backdrop blur on Android 12+, a collapsible icon sidebar and hidden title bar on macOS, and dark and light appearances from one set of semantic tokens.
- **Four languages and OTA updates**: Simplified Chinese, Traditional Chinese, English and Japanese, with signed over-the-air code updates that roll back automatically if a new version fails to start.

![The World screen on macOS: browsing 37 stations worldwide by country or region, with the mini player at the bottom](preview1.png)

## Learn More

Visit the [Roveband GitHub repository](https://github.com/Cooooooker/roveband) for the source code, design notes and release history.
