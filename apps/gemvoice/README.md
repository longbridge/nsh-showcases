# GemVoice

GemVoice is a voice-to-text and audio transcription app for macOS and Windows. Hold a global shortcut, speak, let go, and the transcript lands in the app you were typing in. Speech recognition runs on Google's Gemini transcription models, so no local model is downloaded and the app stays light: with its window closed it idles in the menu bar (macOS) or the system tray (Windows).

The whole interface is built with Native Shell: the main window, the menu bar and tray item, and the floating recording pill are all rendered by Native Shell, with a Rust extension for the microphone, the Gemini client, global key handling and text insertion.

![Home](preview0.png)

## Dictate anywhere

- **Hold to talk or press to toggle.** Pick any key combination as the shortcut. Modifier-only shortcuts such as Option on macOS or Ctrl+Win on Windows fire only on a clean press, so everyday chords like Cmd+Tab never trigger a recording. Escape cancels.
- **Text goes where you are typing.** On macOS the transcript is pasted into the focused field and the previous clipboard is restored afterwards. On Windows the text is inserted into the field that had focus when you started, and never into a window you moved on to. If there is nowhere safe to insert, the transcript stays in History.
- **A floating pill shows what is happening.** Place it at the top, bottom or next to the pointer, or turn it off. In Batch mode it shows a waveform and a timer. In Live mode a teal arc spins around the GemVoice mark until the first words arrive, then the pill grows and the words glide in while you speak. After the paste the pill folds into a circle with a check mark and fades away.
- **Fast and economical.** In Batch mode the text lands about a second after you release the key. You bring your own Gemini API key and pay per use, and the app shows what each transcript cost.

## Batch and Live dictation

Batch mode, the default, sends the whole recording to Google's `gemini-transcribe-1` model when you let go. Live mode, an opt-in choice in Settings, streams audio to `gemini-transcribe-live-1` while you talk, so words appear on the pill as you speak. If the live stream fails for any reason, the recording is sent to the batch model instead, so a dictation is not lost.

A silence gate keeps empty recordings from being sent or billed, optional output ducking lowers the volume of whatever is playing while you speak, and the microphone stays closed whenever you are not dictating.

![History](preview1.png)

## History

Every dictation and file transcript is kept on your computer, newest first, with its duration, latency, mode and cost. Search the text, filter by dictation or file, copy an entry or paste the last one again from the app, the menu bar or the History screen. Entries show whether they came from Batch or Live and are retained up to a limit you choose.

## Vocabulary

Teach GemVoice the words that matter to you: product names, jargon, people and places. Up to 1,000 terms are sent to the model to guide recognition. Each term can also list the ways it tends to be misheard, such as "gem voice" for GemVoice, and those spellings are replaced by the term in every transcript, on word boundaries and without regard to case. Terms can be switched on and off, renamed and searched. On macOS, vocabulary can be imported from the Hex dictation app.

![Vocabulary](preview2.png)

## Transcribe files

Drop in audio or video (wav, m4a, mp3, flac, ogg, mp4, mov) and choose between two modes. Vocabulary mode uses your terms for better spelling. Timestamps and Diarization mode labels speakers and adds time codes, and the result can be exported as plain text or subtitles. Large files are uploaded in a way that survives interruptions, and video has its audio track extracted first.

## Android companion

A companion app for Android, written separately in Kotlin, turns a paired phone into the computer's microphone. You pair it once by scanning a QR code shown on the computer. After that you hold a button on the phone and your speech is dictated into whatever field is focused on the computer, with the same vocabulary, history and pill. The link works over your private network or Tailscale, is off until you enable it in Settings, and each phone can be forgotten at any time. The companion is not built with Native Shell, so Android is not listed as a platform of this entry.

## Privacy and control

- Your Gemini API key is stored in the macOS Keychain or the Windows Credential Manager, never in a file, and is sent only to Google.
- Audio is sent to Google for transcription and nowhere else. Nothing is recorded while you are not dictating.
- Diagnostic logs contain counts and error codes only, never transcripts, vocabulary terms or keys, and can be switched off.
- macOS builds are signed with a Developer ID and notarized, and the app can update itself.

## Who it is for

- People who write a lot and want to speak instead of type, in chat, email, documents and code editors.
- Bilingual and multilingual speakers: recognition handles mixed languages in one sentence, such as Vietnamese and English.
- Anyone who needs quick, accurate meeting or interview transcripts with speaker labels.

The source code is on [GitHub](https://github.com/thuongtin/gemvoice).
