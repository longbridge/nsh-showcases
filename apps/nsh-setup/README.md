# NSH Setup

NSH Setup builds Windows installers from Inno Setup scripts. Keep the script and the build command you have and replace only the compiler: the installer asks the same questions in the same order, in windows drawn by Native Shell.

## A wizard people know, with a modern look

Pages, buttons, texts and keyboard shortcuts are those of Inno Setup. The windows are sharp on every display, and with a dynamic wizard style they follow the light or dark mode of Windows.

## Your own style

A small theme file gives the wizard your colors, corners and font, in the same format that apps made with Native Shell use. The installer and the uninstaller both take it, and you can set your own pictures.

## Works with existing scripts

Sections, the preprocessor, Pascal code with its own pages and forms, and language files are supported. Silent installation keeps its parameters, so people who deploy an app change nothing. What NSH Setup cannot do is an error that names it, never a part skipped silently.

## Build anywhere

The compiler runs on Windows, macOS and Linux, without Wine, so Windows installers can be built next to everything else. It also packages Native Shell apps for Windows.

NSH Setup is a separate project, and is not made or endorsed by the authors of Inno Setup.

[Website](https://huacnlee.github.io/nsh-setup/) · [GitHub repository](https://github.com/huacnlee/nsh-setup)
