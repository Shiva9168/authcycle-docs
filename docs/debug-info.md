---
title: Getting Debugging Information
---

# Getting Debugging Information

Follow these steps to collect error messages when reporting a bug.

- [Chrome](#chrome)
- [Firefox](#firefox)

## Chrome

1. Open AuthCycle.
2. Right-click inside the popup and click **Inspect**.

   ![Right-click AuthCycle and select Inspect](/assets/debugging-screenshots/chrome/step2.webp)

3. Go to the **Console** tab.

   ![Open the Console tab in Chrome DevTools](/assets/debugging-screenshots/chrome/step3.webp)

4. Copy and paste any error messages into your issue report.

## Firefox

1. Go to `about:debugging` and click **This Firefox**.
2. Find **AuthCycle - 2FA Authenticator** and click **Inspect**.

   ![Click Inspect next to AuthCycle in Firefox about:debugging](/assets/debugging-screenshots/firefox/step2.webp)

3. In the Developer Tools window that opens, switch to the **Console** tab.

   ![Switch to the Console tab in Firefox Developer Tools](/assets/debugging-screenshots/firefox/step3.webp)

4. Open AuthCycle again to reproduce the issue, then copy and paste any messages into your issue report.
