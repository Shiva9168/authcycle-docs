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
cd AuthCycle
npm install
```

## Build Commands

| Command | Output | Description |
| ------- | ------ | ----------- |
| `npm run chrome` | `chrome/` | Build the Chrome MV3 extension |
| `npm run firefox` | `firefox/` | Build the Firefox extension |
| `npm run edge` | `edge/` | Build the Edge extension |
| `npm run prod` | release zips | Production build for all targets |

After running `npm run chrome`, load the generated `chrome/` directory as an unpacked extension in `chrome://extensions` with **Developer mode** enabled.

## Checks & Unit Tests

```bash
npm run typecheck   # vue-tsc --noEmit
npm run test:unit   # Mocha unit tests (crypto-v4, OTP, migration, lock, backups)
```

## Tech Stack

- **Frontend:** Vue 3, Pinia, TypeScript, SCSS, SortableJS
- **Build:** Webpack 5, `vue-tsc`, ESLint, Prettier
- **Crypto:** Web Crypto API (`HKDF`, `AES-GCM`), `@noble/hashes/argon2` in a Web Worker (`src/argon-worker.ts`)

## Contributing

1. Fork [Shiva9168/Authenticator](https://github.com/Shiva9168/Authenticator) and create a branch from `dev`.
2. Make sure `npm run typecheck`, `npm run test:unit`, and `npm run chrome` pass cleanly.
3. Open a pull request describing what changed and how you verified it.
