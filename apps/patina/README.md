# Patina

Patina is a free, open-source IPTV player, written in Rust with Native Shell. It is inspired by TiviMate's TV guide and is an independent project, with its own design, code and artwork, and no affiliation with TiviMate. Patina provides no channels or content. You add the playlist or account your provider gave you.

Native releases cover Android TV and Android tablets (Android 8.0 or later), Linux x86_64, macOS 14 or later on Apple silicon, and Windows x64, which the project marks experimental. The latest stable release is v0.2.2, published with the repository's GitHub Releases. In that release the macOS disk image and the Windows installer are previews: the macOS image is not signed with an Apple Developer ID and is not notarized, and the Windows installer is not Authenticode-signed. An iPad build runs on devices through the same player as the desktops and is not distributed yet. Live TV on Samsung Tizen TVs is experimental.

![The TV guide, with the playing channel in the preview, its program description beside it, and the channel rows on a timeline below](preview0.png)

## Guide and channel list

Choose a channel once to preview it, and choose it again to watch it full screen. The guide keeps the playing channel in the preview, puts the current program beside it, and lays the channels out on a timeline. XMLTV guide data, plain or gzip, is matched to channels automatically, and each channel can use its own guide. Where the provider offers catch-up, a past program can be replayed.

The channel list opens over the video, with the program on air under each channel, so the channel can change without leaving full screen.

## Watching

Move the pointer over full-screen video, or tap it, and the play bar appears along the bottom. It names the channel and program, marks live playback, shows the picture's resolution and frame rate, and names the next program. The controls cover sound, picture size, subtitles and tracks, the channel list, the guide, the previous and next channel, play and pause, favorites, program details, recording, multiview, another window, picture in picture, casting and full screen. Each device shows only the controls it can actually perform. A TV remote reaches the same controls.

![Full-screen playback with the play bar: sound and picture on the left, playback in the middle, and the program and the ways to watch it on the right](preview1.png)

![The channel list over full-screen video, with the program on air under each channel](preview2.png)

Desktop and iPad playback goes through libmpv. Android playback goes through a Kotlin host and Media3. A stream the provider cuts reconnects without dropping to an error screen.

Multiview plays up to four tiles on desktop and two on Android tablets and iPad. Picture in picture is available on the desktops, on Android phones and tablets, and on iPad. A TV leaves picture in picture out. The desktop builds can open another player window on its own guide. Picture size, and the audio, subtitle and quality tracks, follow what the stream offers.

Cast sends the channel to a Chromecast or Google TV from Android, Linux, macOS and Windows, and to AirPlay receivers from those systems and from iPad. Play here brings the channel back to the device.

## Library, movies and parental controls

Favorites, custom groups, reordering, hiding and history keep the channels you watch within reach, and search covers channels and programs. Several playlists can be browsed together. Sources are M3U playlists, by URL or from a file, plus Xtream Codes and Stalker portals.

Movies and Shows open the on-demand catalog those portal sources provide. Filter by playlist and category, search and sort titles, open seasons and episodes, resume an unfinished item and continue into the next episode. An M3U import stays a channel playlist. Patina does not guess a movie catalog from channel names or URL extensions.

A PIN can protect channels, groups, movies and series, with a timed unlock or a session unlock.

## Recording

Record starts the live channel that is playing, from the play bar or from the guide, and the capture keeps running independently of the player window. Patina does not schedule future or repeating recordings. A retained recording supports pause, seeking, resume and playback from the beginning. The iPad build and the Samsung TV packages do not record.

## Language and private storage

The interface has eleven language options, detects the system language, and can switch language live. On desktop, iPad and Android the local catalog, including credentials, is encrypted with SQLCipher.

## Native Shell

Native Shell draws the screens and the theme: the guide, the channel list, the library, movies and series, settings and the play bar. Video sits in that interface as its own layer, played by libmpv on desktop and iPad and by Media3 on Android.

Twenty crates live under crates/. Eleven of them are sans-IO. Scenario tests run the whole app headless, each in its own process.

Patina is licensed AGPL-3.0-only.

The Linux pictures show a viewer's own playlist. Channel names, logos and programs belong to their owners, who have no affiliation with Patina.

[Patina on GitHub](https://github.com/teng-lin/patina-iptv)
