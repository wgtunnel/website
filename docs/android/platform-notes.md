---
sidebar_position: 1
slug: /android/platform-notes
---

# Platform Notes

Most of the Android app's features are covered in [Features](/docs/features). This page covers the
app's builds, how they differ, where to get them, and how to verify them, plus notes for GrapheneOS
and Android TV.

## App Flavors

WG Tunnel is built in three flavors. All of them are free and open source, with no trackers or
closed-source dependencies. They differ only in where they're distributed and in what each store's
rules allow:

| Flavor | Where to get it | Updates | Other differences |
|---|---|---|---|
| **Standalone** | [GitHub releases](https://github.com/wgtunnel/android/releases), plus [nightly builds](#nightly-builds) | **In-app updater**: checks for, downloads, and installs updates | None |
| **F-Droid** | [IzzyOnDroid](https://apt.izzysoft.de/fdroid/index/apk/com.zaneschepke.wireguardautotunnel), [WG Tunnel's F-Droid repo](https://fdroid.wgtunnel.com), Zapstore, and GitHub releases | **No in-app updater**: updates come through your store app | None |
| **Google** | [Google Play](https://play.google.com/store/apps/details?id=com.zaneschepke.wireguardautotunnel) | **No in-app updater**: updates come through Google Play | No donation links and no [packet TTL](/docs/features#privacy-and-censorship) setting, to meet Google Play's policies |

The standalone flavor's in-app updater checks for a new version once a day, when you're online, and
lets you know with a notification. If notifications are off for WG Tunnel, it can't tell you, so check
yourself with **Check for update** in **Support**. Nothing downloads until you tap the notification or
**Download and Install**, and Android asks you to confirm the install.

The standalone and F-Droid flavors are signed with the same key, so you can install one over the
other and keep your tunnels and settings. The Google Play build is signed by Google with a different
key, so Android won't install it over another flavor, or another flavor over it. To switch to or from
Google Play, back up with [Backup and Restore](/docs/security-and-backup#backup-and-restore), uninstall,
then install the new flavor and restore.

### Nightly Builds

[Nightly builds](/download#android-nightly) are made from the latest development code. They install as a separate app, **WG Tunnel Nightly**, with
its own icon, tunnels, and settings, so you can try new changes next to your regular install. Android
allows only one VPN at a time, so only one of the two can have a tunnel running.

Nightly builds are less tested, and are always the standalone flavor, whether you get them from the
download page, WG Tunnel's F-Droid repo, or Zapstore. So they keep the [in-app updater](#app-flavors), which
offers each new nightly build, even when your store app also updates them.

## Verifying Your Download

- **Reproducible builds**: [IzzyOnDroid](https://izzyondroid.org) rebuilds each release of the F-Droid flavor from source and
  checks that it matches the published APK, which confirms the app is built from the public code. See
  the [latest verification results](https://shields.rbtlog.dev/com.zaneschepke.wireguardautotunnel).
- **Signing certificate**: every GitHub release lists the SHA-256 fingerprint of the signing
  certificate. To check an APK you downloaded:

  ```sh
  apksigner verify --print-certs wgtunnel.apk | grep SHA-256
  ```

## GrapheneOS

WG Tunnel works with GrapheneOS's memory tagging (MTE) turned on, so there's no need to turn on
exploit protection compatibility mode for it. Older versions crashed with memory tagging on, because
of a bug in the Go runtime that the tunnel engine is built with. Go fixed it, and WG Tunnel has
shipped with the fix since version 5.6.0.

## Android TV

WG Tunnel runs on Android TV and Google TV, with full remote control navigation. A few things work
differently there:

- Features that depend on things TVs don't have, like a notification shade or a file picker, are
  hidden or adapted.
- Updates in the standalone flavor download inside the app, since some TVs never run downloads started
  by the system.

Amazon Fire TV isn't officially supported, but the app works when sideloaded.
