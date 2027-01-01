---
title: Add Your First Account
---

# Add Your First Account

This guide walks through adding a 2FA account and locking your vault with a password.

## Before You Start

Make sure AuthCycle is installed and pinned to your browser toolbar so you can open it in one click.

![pin to toolbar](/assets/quickstart/pin-to-toolbar.webp)

## Option 1: Scan a QR Code (Fastest)

1. Open the website where you are turning on 2FA until a QR code appears on your screen.
2. Click the **AuthCycle** icon in your toolbar.
3. Click the **Scan QR** icon in the top-right header.

   ![click qr button](/assets/quickstart/add-qr.webp)

4. Click and drag a box around the QR code on the page.

   <video src="/assets/quickstart/qr-scan.webm" autoplay loop></video>

5. The account is added immediately and starts showing your 6-digit code.

   ![Example account entry](/assets/quickstart/example-entry.webp)

## Option 2: Type the Setup Key Manually

If a website shows a text key instead of a QR code (or won't let you scan):

1. Click **+** in the header to add a new account.

   ![manual entry](/assets/quickstart/click-add.webp)

2. Choose **Manual Entry**, enter the website name (Issuer) and the secret key, then click **OK**. If the secret or issuer + account already exists in your vault, AuthCycle shows an inline duplicate warning before saving.

   ![add account](/assets/quickstart/add-account.webp)

## Set a Password (Recommended)

By default, accounts are saved without a password lock. To protect them:

1. Open the **Settings** tab at the bottom and click **Security**.
2. Enter a password and confirm it, then click **OK** (buttons stay disabled until required fields are filled and valid).
3. From now on, AuthCycle will ask for your password when your browser starts or after the auto-lock timer expires.
4. To remove an existing password later, enter your current password and **hold Remove for 3 seconds**.

## Everyday Tips

- **Quick copy:** While on the **Vault** tab (outside Search and Edit mode), press `1`–`9` to copy the matching visible account's code immediately.
- **Side Panel / Sidebar:** Open the header `⋯` menu and choose **Open side panel** (or **Pop out window**) to keep codes visible while switching tabs.
- **Privacy & timers:** Open **Settings → Preferences** to toggle **Hide Codes**, switch **Timer Style** between **Ring** and **Bar**, or enable **Compact Density**.
