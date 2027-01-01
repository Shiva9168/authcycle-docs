---
title: Export and Import Backups
---

# Export and Import Backups

Always keep a backup of your codes. If you lose access to your browser or switch computers, a backup lets you restore all your accounts in seconds.

## Save a Backup File to Your Computer

![backup menu](/assets/quickstart/backup-menu.webp)

1. Open the **Backup** tab in AuthCycle.
2. Click **Download Backup File**.
   - **If you have set a password** (in **Settings -> Security**), the downloaded `.json` file is automatically encrypted with your password.
   - **If you have NOT set a password**, AuthCycle warns you and exports an unencrypted file. Anyone who opens that file can read your 2FA keys.

Unencrypted `.txt` backups use a standard format that works with other 2FA apps too. See [Standard Backup Format](/docs/otp-backup) for compatible apps.

> Steam and Battle.net accounts use custom formats and are saved in `.json` backups.

::: danger IMPORTANT — Use Password-Protected Backups
Unencrypted backup files expose your 2FA secrets in plain text. Set a password in **Settings -> Security** before downloading a backup whenever possible.
:::

> **Tip:** To transfer or edit a single account, hover over it (in non-compact view) to access **QR**, **Pin**, and `⋯` (**Edit**, **Copy account**, **Move to group**, **Delete** with 6-second Undo), or tap **Edit** (pencil) in the header.

## Automatic Cloud Backups

AuthCycle can automatically upload backups to **Google Drive** or **Dropbox**.

::: info OneDrive Temporarily Disabled
OneDrive backup is currently disabled in the UI, though the code remains in the repository and can be re-enabled in a future release.
:::

1. Open **Backup** and click the cloud service you want to connect.
2. Sign in and allow access when prompted.

> It may take a few seconds for the sign-in window to appear.

Once connected, your linked account appears in the backup screen, and backups are saved encrypted by default when you have a password set.

![cloud backup](/assets/quickstart/cloud-backup.webp)

## Restore / Import a Backup

1. Open **Backup** and click **Import Backup**.
2. A new tab opens with three ways to import: **Import Backup File**, **Import QR Image Backup**, and **Import Text Backup**.

![import backup](/assets/quickstart/import-backup.webp)

::: warning Importing Replaces Matching Entries
If you already have accounts saved in AuthCycle, importing a backup can overwrite or replace matching entries. Download a fresh backup first if you aren't sure.
:::

### Which Import Option Should I Use?

- **Import Backup File:** Drag and drop (or choose) a `.json`, `.2fas`, or `.txt` file from AuthCycle (either downloaded to your computer or saved in the `Authenticator Backups` folder on Drive/Dropbox/OneDrive as `yyyymmdd.json`) or a supported external authenticator app. If the backup is password-protected, enter the password you used when exporting it.
- **Import QR Image Backup:** Choose this if you have screenshots or photos of QR codes (you can select multiple images at once).
  > **Moving from Google Authenticator?** In Google Authenticator, open the menu (`⋮`) -> **Transfer accounts** -> **Export accounts**, select up to **5 accounts at a time** (Google allows 10, but smaller batches avoid scan errors), take a screenshot of the QR code, and import that image here.
- **Import Text Backup:** Choose this if you copied your backup text or `otpauth://` links directly.

### Supported External Backup Formats

| App | File Format | Encrypted Backup Support | Preserved Metadata |
| --- | --- | --- | --- |
| **Upstream Authenticator** | `.json` | Yes (Argon2id + AES-256-CBC) | Issuer, account, secret, type, algorithm, digits, period, counter |
| **Aegis** | `.json` | Yes (scrypt + AES-256-GCM) | Groups, favorites (pinned), notes (capped at 120 chars) |
| **2FAS** | `.2fas` | Yes (PBKDF2-SHA256 + AES-256-GCM) | Groups, algorithm, digits, period, counter |
| **Ente Auth** | `.txt` | Plaintext `.txt` supported (encrypted `.json` in the works) | All fields included in `otpauth://` URIs |
| **Bitwarden** | `.json` | Plaintext only (export unencrypted JSON) | Folders (as groups), favorites (pinned), notes (capped at 120 chars) |
