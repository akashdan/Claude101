# Security policy

## Supported versions

Only the [latest release](https://github.com/akashdan/Claude101/releases/latest) gets fixes.

## Reporting a vulnerability

Please **don't open a public issue** for security problems. Use GitHub's private reporting instead: **Security → Report a vulnerability** on this repository. Include steps to reproduce, the affected version and the impact. You can expect an acknowledgement within 7 days.

## Security model

- The Android app requests **no permissions** — in particular, no `INTERNET` permission. It can't send data anywhere.
- Simulation labs run entirely in the page with no network access.
- All content is bundled at build time. The WebView loads only `file:///android_asset/index.html`. Other links are handed to the system browser.
- Progress is stored in the app's private `SharedPreferences`. Backups are a code the user copies manually.
- Content strings are HTML-escaped before rendering. Lesson HTML is generated at build time from reviewed Markdown.
- Release signing keys live only in GitHub Actions secrets and are never committed (`*.jks` and `*.keystore` are git-ignored).

Areas we'd especially like reports on: script injection through content or backup codes, JavaScript-bridge misuse, and supply-chain issues in the build.
