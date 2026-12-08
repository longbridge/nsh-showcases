# Langnext

Langnext is a desktop translation and dictionary app for macOS and Windows, built with Native Shell. A floating Quick Translate window stays one shortcut away from any app, while AI models, classic translation services, local dictionaries and speech share the same workspace, so you can compare, understand and keep what matters without leaving context.

![Quick Translate translating an English paragraph into Chinese with the LLM preset, with Google Web and DeepLX presets ready above it](preview0.png)

## Translate without leaving the app you are in

Open Quick Translate with Alt+Shift+D on Windows or ⇧⌘D on macOS, from the tray, or while the main window stays hidden. Type or paste text, paste a screenshot, translate the current selection with Alt+D or ⇧⌘T, press the copy shortcut twice to translate copied text, or drag over text to reveal a translate button. Every enabled preset runs in parallel, so an AI translation can be compared with DeepL, Google Cloud or Google Web in the same window. Automatic language detection routes between your primary and preferred languages, sentence alignment highlights matching source and translated sentences, and back-translation offers a quick check on meaning.

![Quick Translate showing an English paragraph translated into Chinese by Google Web, DeepLX and an LLM, beside an ODE dictionary entry for “selection”, with the sentence-alignment preview open over the back-translation](preview1.png)

![Shortcuts settings with Open Quick Translate, Screenshot Translate and Translate Selection, plus double-copy and drag-button options](preview7.png)

## Put AI and classic engines side by side

Connect OpenAI, Google Gemini, Anthropic, DeepSeek or a custom endpoint through OpenAI Chat Completions, OpenAI Responses, Anthropic Messages or Gemini APIs. A preset holds a primary model, an ordered fallback chain, temperature, output-token limits, an option to skip reasoning, and prompt templates with source language, target language and text variables. Presets can sit beside DeepL API, self-hosted DeepLX, Google Cloud Translation and keyless Google Web translation, and run together in Quick Translate.

![Presets settings with LLM, Google Cloud, DeepL, Google Web and DeepLX, and an LLM model and prompt template panel](preview2.png)

![A Google Gemini provider with its connection, API key and model list](preview6.png)

## Read text from a screen or an image

Capture a region with Alt+S on Windows or ⇧⌘S on macOS, open Screenshot Translate from the tray, or paste an image into Quick Translate. OCR channels run in order with later channels as backups: built-in offline PaddleOCR (PP-OCRv6 Small), multimodal vision models, Baidu OCR and Google Cloud Vision. Recognized text lands in Quick Translate ready for the same presets, dictionaries and speech.

![OCR settings with PaddleOCR, Baidu OCR and a multimodal vision model in priority order](preview3.png)

## Keep local dictionaries close

Import MDX files or folders with companion MDD resources. Langnext indexes them locally and renders full HTML entries, images and pronunciation audio offline. Open several dictionaries as tabs and compare a word across them, or add an AI dictionary that reads the selected word together with its surrounding sentence.

![Local dictionary settings with imported MDX sources and recognised dictionaries](preview4.png)

## Listen, then keep the word

Google Cloud TTS and Azure Speech read source text, translations and back-translations, with voice families, gender, per-language voice overrides, speaking rate and pitch. Dictionary entries can play their embedded audio. Send a result or a dictionary entry to an Anki deck through AnkiConnect with the profile, deck, note type, source field and translation field you choose.

![Wordbook settings for an Anki deck, note type and field mapping](preview5.png)

## Native on the desktop

Every screen is drawn with Native Shell. A Rust extension provides the selection reader, screen capture, local OCR, dictionary indexing and SQLite storage, and macOS asks for Accessibility, Screen Recording and Input Monitoring access where those features need it. The interface follows light, dark or system appearance, runs in English or Simplified Chinese, can start silently in the tray, and updates itself from signed releases.

Langnext is open source under the Apache License 2.0. [GitHub repository](https://github.com/pzyyll/langnext-app)
