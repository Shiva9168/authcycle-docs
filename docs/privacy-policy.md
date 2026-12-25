---
title: Privacy Policy
---

# Privacy Policy

Effective Date: 2026-12-25

AuthCycle generates all login codes locally on your computer. There is no central server, no telemetry, and no analytics tracking.

## Where Your Data Lives

- Your accounts and settings are stored inside your browser's built-in extension storage.
- If you set a password in **Settings -> Security**, your 2FA secrets and any saved cloud-backup login tokens are encrypted before being saved.
- While the vault is unlocked, your temporary unlock key is kept only in browser memory and is cleared automatically when you lock the vault, when the auto-lock timer runs out, or when you close your browser.

## When Data Leaves Your Computer

Nothing is sent anywhere unless you turn on or trigger one of these optional features yourself:

1. **Browser Sync** — uses your browser's own sync service (Google Account or Firefox Account) to sync your saved data across your devices.
2. **Google Drive Backup** — uploads your backup file to your Google Drive.
3. **Dropbox Backup** — uploads your backup file to your Dropbox.
4. **OneDrive Backup** *(currently disabled in the UI)* — uploads your backup file to your OneDrive if enabled in a future release.
5. **Time Sync** — sends a `HEAD` request to `https://www.google.com/generate_204` only when you click **Sync Clock with Google** to adjust for local clock drift.

Cloud backups are encrypted by default whenever you have a password set.

## Screen Capture, Clipboard, and Autofill

- **Screen Capture for QR Codes:** When you click **Scan QR** (or use the scan shortcut), AuthCycle captures the visible area of the active tab locally in your browser to decode the QR code. The screenshot is never uploaded or stored.
- **Clipboard:** The optional `clipboardWrite` permission is used only when you click an entry to copy its code.
- **Autofill / Smart Fill:** The `activeTab` and `scripting` permissions are used only when you trigger Autofill/Smart Fill or Scan QR on the active tab.

## Third-Party Cloud Providers & Google API Disclosure

If you connect Google Drive, Dropbox, or OneDrive, those services handle your backup files under their own privacy policies.

AuthCycle's Google Drive integration requests only the `https://www.googleapis.com/auth/drive.file` scope, which limits access strictly to backup files created by AuthCycle (not your other Google Drive files). AuthCycle's use and transfer of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

## Data Retention and Deletion

- **Local data:** You can delete individual accounts inside the extension at any time, or uninstall AuthCycle to remove all locally stored extension data.
- **Cloud backups:** You can disconnect a cloud provider in AuthCycle's backup settings, delete the backup file from your Google Drive or Dropbox account, and revoke AuthCycle's access from your provider's account security settings.

## Contact

If you have questions about privacy or security, [open an issue on GitHub](https://github.com/Shiva9168/Authenticator/issues/new). For technical details on how encryption is implemented, see [Security & Encryption](/docs/dev-security).
