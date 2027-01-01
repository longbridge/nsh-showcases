# Halo

A local-first macOS AI assistant that sees your screen in real time, talks offline, and acts directly on your Mac with your own models.

Halo is built with Native Shell and a Rust native extension for Apple Silicon Macs running macOS 14 or later. The floating HUD panel, trajectory viewer, model and capability settings, voice settings, permissions guide, action guard, and update prompts are all rendered with Native Shell.

![Halo floating HUD window with quick commands and replayable trajectories](preview0.png)

## Screen control and visual guidance

Halo perceives your screen through a live capture stream and works directly across desktop apps, web pages, and multiple displays with a visible cursor. When you prefer to stay in control, it can simply draw circles, arrows, and highlights on screen to point out the next step without clicking for you.

## Offline push-to-talk and live voice calls

Hold a hotkey to dictate commands or start a continuous live voice conversation with echo cancellation and natural barge-in. On-device speech recognition and synthesis keep voice interactions responsive and private on your Mac.

## Trajectories, local memory, skills, and MCP

Every completed workflow is recorded as a step-by-step trajectory that you can inspect and replay in one click. Plain-text memory stays local on your Mac alongside read-only mounting for existing Obsidian or notes folders, automatic discovery of local skills, and integration with MCP tools.

## Bring your own model

Connect directly to OpenAI, Claude, Gemini, DeepSeek, Qwen, GLM, Kimi, Copilot, OpenRouter, or local servers such as Ollama. API keys and diagnostic logs remain on your Mac.

[Website](https://halo.evanlong.me) · [GitHub repository](https://github.com/evanlong-me/halo)
