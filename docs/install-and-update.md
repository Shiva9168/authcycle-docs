---
title: Install & Update
---

# Install & Update

The easiest way to install AuthCycle is from your browser's official extension store so you receive automatic updates. You can also download release packages from [GitHub Releases](https://github.com/Shiva9168/Authenticator/releases) or build from source.

## Install from Browser Store (Recommended)

- **Chrome / Chromium / Brave:** [Chrome Web Store](https://chromewebstore.google.com/detail/jepgdfihnhhjhbcljghedaafdpdmapee)
- **Microsoft Edge:** [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/chjjndiamihccmmgehijjoipnopdniom) *(or install from the Chrome Web Store)*
- **Firefox:** [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/authcycle-2fa-authenticator/) *(Firefox 140.0+)*

::: info Store Review Status
Chrome Web Store and Firefox Add-ons listings are currently under review. If you're using a Chromium-based browser, you can install now from [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/chjjndiamihccmmgehijjoipnopdniom) or [GitHub Releases](https://github.com/Shiva9168/Authenticator/releases).
:::

After installing, click the puzzle-piece icon in your browser toolbar and pin **AuthCycle** so it stays easy to reach.

## Install Manually (GitHub Releases)

If you prefer manual `.zip` installation or offline builds:

### Chrome or Edge

1. Download the latest Chrome/Edge release `.zip` from [GitHub Releases](https://github.com/Shiva9168/Authenticator/releases) and extract it to a folder you won't accidentally delete (for example, `Documents/AuthCycle`).
2. Open `chrome://extensions` (or `edge://extensions` in Edge).
3. Turn on **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the extracted folder.

### Firefox

1. Download the latest Firefox release package from [GitHub Releases](https://github.com/Shiva9168/Authenticator/releases).
2. Open `about:addons`, click the gear icon, and choose **Install Add-on From File...** (or load temporarily via `about:debugging` for testing).

## Updating Without Losing Your Codes

::: danger CRITICAL — Never Uninstall to Update
Uninstalling or removing the extension will permanently delete all locally stored accounts. Always make a backup first.
:::

- **Store installs:** Updates install automatically in the background without losing your data.
- **Manual `.zip` installs:**
  1. Open **Backup** and click **Download Backup File** first just to be safe.
  2. Extract the new release `.zip` over your existing extension folder (do not remove the extension).
  3. Open `chrome://extensions` (or `edge://extensions`) and click **Reload** on AuthCycle.

Developers who want to compile the extension from source can follow [Build & Contribute](/docs/dev-building).
