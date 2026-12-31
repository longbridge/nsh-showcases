# Omawarden

Omawarden is a native desktop client for Bitwarden and self-hosted Vaultwarden servers. The interface is a TSX app on Native Shell, and a Rust engine handles encryption, sync and the system keyring.

## Features

- **The whole vault in one window.** Logins, cards, identities, secure notes and SSH keys, with vaults and folders in a collapsible sidebar and a tab for each item type.
- **Live TOTP codes.** The current code and the time it has left are shown next to the login they belong to.
- **Password generator.** Random passwords with an entropy estimate, or Diceware passphrases.
- **SSH keys.** Generate, import and preview keys, then save them to the vault or export them.
- **Keyboard first.** An action palette and shortcuts cover copying, editing, syncing and locking.
- **Careful with secrets.** Fields stay masked until you reveal them, and copied secrets are cleared from the clipboard after a set time.
- **Two themes.** Tokyo Night for dark, Catppuccin Latte for light, with adjustable text size.

## Use cases

- Look up and copy a password with its one-time code without opening a browser.
- Use a self-hosted Vaultwarden server from a native Linux app.
- Keep SSH keys in the same vault as the accounts they belong to.

Omawarden is at an early stage and still changing quickly. Its author advises keeping independent backups and not using it as the only password manager.
