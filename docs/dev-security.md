---
title: Security & Encryption
---

# Security & Encryption

This page documents the cryptographic design and storage boundaries used in `Shiva9168/Authenticator`.

## Key Derivation (Argon2id)

Master passwords are never stored in plaintext. Key derivation runs off the main thread inside a Web Worker (`src/argon-worker.ts`) using `@noble/hashes/argon2` (no `unsafe-eval` CSP required) with:

- **Algorithm:** `Argon2id`
- **Memory:** `19 MiB` (`1024 * 19`)
- **Iterations (`time`):** `2`
- **Parallelism:** `1`
- **Hash length:** `32` bytes + random salt

### Double-Hash Verification

1. `saltedHash = Argon2id(password, key.salt)` — its hash segment (`possibleHash`) is used as the HKDF input key material.
2. `hashOfHash = Argon2id(saltedHash)` — stored in the `Key` record (`version: 3`).
3. On unlock (`verifyPasswordUsingKey`), the extension derives `possibleHash` from the entered password and verifies it against `key.hash` using constant-time comparison and pinned `Argon2id` cost parameters (`m=16384,t=1,p=1` or `m=19456,t=2,p=1`). Because `key.hash` is a hash *of* the decryption key rather than the key itself, dumping extension storage does not expose the AES key.

## Vault & OAuth Token Encryption (V4)

When a master password is set, `src/models/crypto-v4.ts` encrypts both OTP entries (`EncOTPStorage`) and cloud backup OAuth tokens (`driveToken`, `driveRefreshToken`, `dropboxToken`, `oneDriveToken`, `oneDriveRefreshToken`):

- **Key Derivation:** Web Crypto `HKDF` (`SHA-256`, `salt = keyId || "AuthCycle"`, `info = "AuthCycle-v4-aes-gcm"`) -> non-extractable `AES-GCM` `256`-bit `CryptoKey`.
- **Cipher:** `AES-256-GCM` with a fresh `12`-byte (`96`-bit) `crypto.getRandomValues` IV per item (`{ v: 4, iv, ct }`).
- **Password Changes:** `changePassphrase` re-encrypts both OTP entries and OAuth tokens under the new key before removing old `Key` records.

## Storage & Message Boundaries

- **`chrome.storage.local` / `chrome.storage.sync`:** Holds encrypted vault entries and settings. OAuth tokens and legacy `encodedPhrase` are listed in `LocalUserSettingsDataKeys` and are never synced to `chrome.storage.sync`.
- **`chrome.storage.session`:** Holds `{ cachedPassphrase, cachedKeyId }` in memory only while unlocked; cleared on browser exit, manual lock (`lockVault()`), or the `autolock` alarm (default 30 minutes).
- **Runtime Messaging & Capture:** `src/background.ts` verifies `sender.id === chrome.runtime.id` and requires `!sender.tab` (extension pages only) for privileged actions (`cachePassphrase`, `lock`, `resetAutolock`, cloud OAuth triggers, and context menu/tab updates). QR capture authorizes a single `captureTabId` in `chrome.storage.session`, decodes in the background with `@zxing/library` (`dataUrlToBlob()` avoids `fetch("data:...")` to satisfy strict Firefox `connect-src` CSP), and `src/content.ts` accepts only `isTrusted` mouse events.
- **Side Panel / Sidebar Permissions:** Chrome/Edge declare `sidePanel` (`side_panel.default_path`) and Firefox declares `sidebar_action`, both loading `view/popup.html?sidepanel=1`.

## OAuth Routing, Consent & Destructive Actions

- **Extension-ID OAuth Routing:** On Google Chrome, Google Drive uses native `chrome.identity.getAuthToken()` (`driveAuthMethod = "getAuthToken"`). On Brave, Vivaldi, Opera, Edge, and other Chromium forks (or if `getAuthToken` fails with a non-cancel error), `src/background.ts` routes through `launchWebAuthFlow` using the store package ID in `src/config/oauth.ts` (`chjjndiamihccmmgehijjoipnopdniom` → `/oauth-edge`, `jepgdfihnhhjhbcljghedaafdpdmapee` → `/oauth-chrome`) and persists `driveAuthMethod = "webAuthFlow"` so token refresh and revocation never rely on browser sniffing. Firefox/Gecko uses `chrome.identity.getRedirectURL()`.
- **Firefox Data Consent:** `manifests/manifest-firefox.json` declares `browser_specific_settings.gecko.data_collection_permissions: { required: ["none"] }` (`strict_min_version: "140.0"`).
- **Wipe & Password-Remove Guards:** The extension options page (`view/options.html`) requires both checking a confirmation box and continuously holding **Delete All** for 3 seconds before clearing storage. Removing an existing vault password (`SetPasswordPage.vue`) requires entering the current password and holding **Remove** for 3 seconds. Diagnostic warnings/errors in `storage.ts` and `backup.ts` redact raw entry/response objects.
