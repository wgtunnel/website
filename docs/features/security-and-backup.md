---
sidebar_position: 13
slug: /security-and-backup
---

# Security and Backup

## App Lock <Android /> {/* #app-lock */}

**App lock** (under **Security**) asks you to unlock WG Tunnel before it opens. With two options:

- **Device lock**: your fingerprint, face, or screen lock. It's only offered when your device has a
  screen lock, and not on Android TV.
- **App PIN**: a 4-digit PIN just for WG Tunnel.

After the app has been in the background for a minute, it locks again.

**Lock quick controls** is on by default. It requires an unlock before a home screen widget,
quick settings tile, app shortcut, or tunnel notification button can turn a tunnel or auto-tunneling
on or off. Turn it off to use those controls directly, while the app itself stays locked.

Turning app lock off, changing how it unlocks, or turning off **Lock quick controls** asks you to
unlock first.

:::note
If you use device lock and then remove your device's screen lock, the app opens without asking.
Set a screen lock again, or switch to an app PIN to restore the lock.
:::

## Screen Recording Protection <Android /> {/* #screen-recording-protection */}

Blocks screenshots and screen recording of screens that show keys or server
addresses. The main tunnel list is only protected while it's showing endpoints.

## Backup and Restore {/* #backup-and-restore */}

**Backup and restore** in Settings saves all of WG Tunnel's data (tunnels, settings, and
auto-tunneling rules) to a single file. Set a password of at least 10 characters to encrypt the
backup, and you'll need that same password to restore it. Without a password, anyone with the file
can read your tunnels' private keys.

Restoring replaces all your tunnels and settings with the backup's. A backup can only be restored on
the same or a newer version of the app, and only on the same platform, so an Android backup can't be
restored on desktop or the other way around.

You choose where to save the backup, as a `.zip` file.

- <Android /> If the device has no file picker, as on some Android TV devices, the backup is saved in
  Downloads instead.
- <Desktop /> Restoring needs the WG Tunnel service running, since it stops any active tunnels and
  auto-tunneling first. Quit WG Tunnel and open it again to finish restoring. A backup from another operating system restores without its
  [split tunneling](/docs/split-tunneling#desktop) app lists and blocked apps, since program paths
  differ between systems.

## Encrypted Storage <Desktop /> {/* #encrypted-storage */}

Tunnel configs and other sensitive data are encrypted (AES-256-GCM) in WG Tunnel's
local database. The key is kept in your system's keyring, which is the Windows Credential Manager,
the macOS Keychain, or the Secret Service keyring (like GNOME Keyring or KWallet) on Linux. If no
keyring is available when the key is first created, it's saved in a file that only your user account
can read instead (see [Linux](/docs/desktop/platform-notes#linux)).

If the key is in a keyring that's later locked or not running, WG Tunnel can't unlock your tunnels and asks you to unlock it
and retry. Your tunnels aren't lost. If the key is gone for good, you can start fresh instead, which
clears the encrypted data.

<Android /> The app's data is protected by Android's app sandbox and device encryption.
