---
title: Account Types
---

# Account Types

When adding an account manually, AuthCycle lets you pick an account type. Most websites use **Time Based**, so only change this if a service specifically tells you to.

| Option | What It Means |
| ------ | ------------- |
| **Time Based** *(default)* | Codes refresh automatically every 30 seconds. Used by almost all websites (Google, GitHub, Discord, etc.). Technically called `TOTP`. |
| **Counter Based** | Codes stay the same until you click the refresh button to get the next one. Used by some older hardware/enterprise logins. Technically called `HOTP`. |
| **Battle.net** | For Blizzard Battle.net accounts. You can extract your key with [Sneezry/PyGetBlizSecret](https://github.com/Sneezry/PyGetBlizSecret/). |
| **Steam** | For Steam Guard mobile AuthCycle codes. Requires your `shared_secret` ([guide](https://github.com/SteamTimeIdler/stidler/wiki/Getting-your-%27shared_secret%27-code-for-use-with-Auto-Restarter-on-Mobile-Authentication#getting-shared-secret-from-android-windows)). |
