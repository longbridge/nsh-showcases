# Safay

Safay is a two-factor authenticator for Mac, Windows, Linux, iPhone, iPad and Android, built with Native Shell. It keeps your TOTP accounts in a local, end-to-end encrypted vault, shows the current codes, and backs the vault up to a location you choose, without a Safay account or server.

## Codes at a glance

Accounts appear as cards or a compact list, each with a colored monogram or the site's own icon, the current code and a countdown ring. One click copies a code. Search across every account, categories with multiple membership and drag to reorder keep a long list manageable. Safay supports TOTP with SHA-1, SHA-256 and SHA-512, 6 or 8 digits and 30 or 60 second periods, plus Steam Guard and Battle.net.

![Accounts as a list in dark appearance](preview1.png)

## One code base, every screen

The same Rust code renders native windows on macOS, Windows and Linux, and a phone interface of its own on iOS and Android, each in its system's look: navigation bars, menus, sheets and search follow the platform. On tablets and open foldables the categories move to a sidebar and the accounts appear as cards.

<img src="preview3.png" alt="Safay on iPad: categories in a sidebar and accounts as cards" width="428"> <img src="preview5.png" alt="Safay on an unfolded iPhone Duo: categories in a sidebar and accounts as cards" width="456">

<img src="preview4.png" alt="Safay on iPhone: the accounts list" width="254"> <img src="preview6.png" alt="Safay on a folded iPhone Duo: the accounts list with category chips" width="379"> <img src="preview7.png" alt="Safay on Android: choosing where to restore a backup from" width="247">

## Adding accounts

Enter a setup key, paste otpauth links (including Google Authenticator migration codes) or scan a QR code with the camera on every platform. On macOS, Windows and Linux you can also drop QR code images or select a QR code on screen; on iOS and Android, pick one from your photos. Backups from Aegis, 2FAS, Ente Auth, Proton Authenticator, Authenticator and Bitwarden import directly, as do CSV exports from Apple Passwords and other password managers.

## A vault that stays yours

The vault is protected by a master password with Argon2id and AES-256-GCM. Unlock it with Touch ID on macOS, Face ID or Touch ID on iOS (both backed by the Secure Enclave), Windows Hello on Windows, or biometrics backed by the Keystore on Android. Safay locks automatically, on sleep and on screen lock. Showing a secret or QR code and exporting ask for biometrics or the master password first. Key reminders gather accounts whose keys are old under "Overdue", so you know which ones to renew.

![Account details](preview2.png)

## Backup and sync

Only the encrypted vault leaves the device: to WebDAV, Nextcloud, a Synology NAS, Dropbox, OneDrive or Google Drive on every platform, to iCloud on macOS and iOS, and to any folder on macOS, Windows and Linux. Changes sync automatically. When two devices change the vault, Safay compares the versions and lets you resolve the conflict instead of silently overwriting either.

## Always within reach

On macOS, Windows and Linux, a menu bar or tray panel and global shortcuts bring up codes from anywhere. On macOS, Alfred, Raycast and Tinycast can search your accounts and ask Safay to copy a code. Safay is available in English, Simplified Chinese and Traditional Chinese, in light and dark appearance.

[Website](https://safay.gicek.com) · [GitHub repository](https://github.com/gicek/safay)
