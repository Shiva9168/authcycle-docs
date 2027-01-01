---
title: Build & Contribute
---

# Build & Contribute

This page is for developers and contributors who want to build AuthCycle from source, run tests, or submit pull requests.

## Prerequisites

- **Node.js** (v20 or newer recommended) and **npm**
- **Git**

## Clone & Install

```bash
git clone https://github.com/Shiva9168/Authenticator.git
cd Authenticator
npm install
```

## Build Commands

| Command | Output | Description |
| ------- | ------ | ----------- |
| `npm run chrome` | `chrome/` | Build the Chrome MV3 extension |
| `npm run firefox` | `firefox/` | Build the Firefox extension |
| `npm run edge` | `edge/` | Build the Edge extension |
| `npm run prod` | `release/` | Unpacked production builds for `chrome/`, `edge/`, and `firefox/` |

After running `npm run chrome`, load the generated `chrome/` directory as an unpacked extension in `chrome://extensions` with **Developer mode** enabled.

## Checks & Unit Tests

```bash
npm run typecheck   # vue-tsc --noEmit
npm run test:unit   # Mocha unit tests (56 passing: argon, crypto-v4, OTP, otpauth, migration, qr-decode, lock, oauth, backups, storage)
```

## Tech Stack

- **Frontend:** Vue 3, Pinia, TypeScript, modular SCSS (`sass/_tokens.scss`, `_popup-vault.scss`, `_popup-pages.scss`, `_popup-menus.scss`), locally bundled **Inter** + **JetBrains Mono** fonts, SortableJS
- **QR Decoding:** `@zxing/library` running in the background (`src/models/qr-decode.ts`)
- **Build:** Webpack 5, `vue-tsc`, ESLint, Prettier
- **Crypto:** Web Crypto API (`HKDF`, `AES-GCM`), `@noble/hashes/argon2` in a Web Worker (`src/argon-worker.ts`)
- **OAuth:** Store extension-ID redirect mapping in `src/config/oauth.ts`; OAuth client credentials live in `src/models/credentials.ts` (required for `npm run prod`, excluded from Git via `--skip-worktree`).

## Contributing

1. Fork [Shiva9168/Authenticator](https://github.com/Shiva9168/Authenticator) and create a branch from `dev`.
2. Make sure `npm run typecheck`, `npm run test:unit`, and `npm run chrome` pass cleanly.
3. Open a pull request describing what changed and how you verified it.
