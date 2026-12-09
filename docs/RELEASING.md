# Releasing

Every push to `main` that changes the app or content runs **Build APK**, which:

1. Builds the course bundle from `curriculum/`.
2. Builds debug and release APKs with `versionCode = <run number>` and `versionName = 1.0.<run number>`.
3. Publishes a GitHub Release `v1.0.<run number>` with `ClaudeAcademy.apk` and `ClaudeAcademy.apk.sha256`.

You can also start it by hand: **Actions → Build APK → Run workflow**.

## Set up a permanent signing key (recommended)

Without a key, CI signs with a temporary debug key that changes on every run, so **a new release can't install over a previous one**: users have to uninstall first, which deletes their on-device progress. Set up a stable key once:

```bash
keytool -genkeypair -v -keystore release.jks -alias claudeacademy \
  -keyalg RSA -keysize 4096 -validity 10000
base64 -w0 release.jks > release.jks.b64     # macOS: base64 -i release.jks
```

Add four **repository secrets** (Settings → Secrets and variables → Actions):

| Secret | Value |
|---|---|
| `SIGNING_KEYSTORE_BASE64` | contents of `release.jks.b64` |
| `SIGNING_STORE_PASSWORD` | keystore password |
| `SIGNING_KEY_ALIAS` | `claudeacademy` (or your alias) |
| `SIGNING_KEY_PASSWORD` | key password |

Keep `release.jks` and its passwords somewhere safe and **never commit them**. If you lose the key, you can't publish updates that install over existing installs.

## Changelog

Add a short entry to [CHANGELOG.md](../CHANGELOG.md) under **Unreleased** with each meaningful change. When a release goes out, rename the heading to its version.

## Google Play (optional)

For Play distribution, build an app bundle with `./gradlew bundleRelease` using the same keystore, enable Play App Signing, and raise `targetSdk` to whatever Play currently requires.
