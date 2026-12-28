---
title: "Privacy Policy for Jabr (جَبْر)"
lastUpdated: "2026-12-29"
locale: "en"
---

**Last Updated:** December 29, 2026  
**Application:** Jabr (`com.jabr.app`)

Privacy is an architectural foundation of **Jabr**, not an afterthought. Jabr is engineered to operate **100% offline**.

## 1. Data Collection
**We collect zero personal or usage data.**
- Jabr has no user accounts, sign-ups, logins, emails, or cloud profiles.
- Jabr contains zero ad networks, crash reporters, or third-party analytics SDKs.
- The `android.permission.INTERNET` permission is explicitly removed from `AndroidManifest.xml`, making outbound network transmission technically impossible.

## 2. Where Your Data Lives
All Qada prayer balances, daily completion logs, streak history, and settings stay strictly on your device inside:
- Local **Room (SQLite)** database (`jabr_db`)
- Local **Preferences DataStore** (`jabr_prefs`)

## 3. Minimal Permissions Audit
Jabr only uses minimal, strictly local system permissions:
- **Notifications (`POST_NOTIFICATIONS` — Optional):** Used solely to deliver local Qada prayer reminders and handle background `[Done]` actions.
- **Coarse Location (`ACCESS_COARSE_LOCATION` — Optional, one-time):** Used only if you explicitly tap GPS detection to match your nearest city locally from the offline catalog. Coordinates are never transmitted. You may alternatively pick any city manually with zero location permission.
- **Boot Receiver (`RECEIVE_BOOT_COMPLETED`):** Reschedules local offline prayer reminders after device reboot.
- **Zero Storage Permissions:** Share cards export via Android's scoped `FileProvider`, and JSON backups use Android's Storage Access Framework (`SAF`).

## 4. Backups & Share Cards
- Manual JSON backups are written solely to the location you choose via Android's system file picker.
- Generated Share Cards never display remaining Qada counts or missed years.

## 5. Contact
For privacy questions, please reach out to: `support@jabr-app.pages.dev`.
