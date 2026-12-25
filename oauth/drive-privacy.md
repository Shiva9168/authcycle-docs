---
title: Google Drive Integration Privacy
---

# Google Drive Integration Privacy

## How Google Drive Backup Works

AuthCycle runs completely in your browser—we never see or have access to your accounts or backup files.

When you connect your Google Account, AuthCycle uploads your backups (encrypted by default when a password is set) to an `Authenticator Backups` folder in your Google Drive. The extension only stores the login token needed to upload files and the ID of that backup folder, and those tokens are encrypted when you have a vault password set.

## How to Disconnect or Remove Data

- To stop automatic uploads, open **Backups -> Google Drive** and click **Logout**.
- You can also revoke access anytime in your [Google Account permissions](https://myaccount.google.com/permissions).
- Disconnecting does not delete existing backup files in your `Authenticator Backups` folder on [drive.google.com](https://drive.google.com/), so you can manage or delete them yourself.

## Contact

If you have questions, [open an issue on GitHub](https://github.com/Shiva9168/Authenticator/issues/new).
