---
sidebar_position: 13
slug: /security-and-backup
---

# Security and Backup

## App Lock <Android /> {/* #app-lock */}

**App lock** (under **Security**) requires a PIN to open the app and to control tunnels from
outside it. The home screen widget, quick settings tiles, app shortcuts, and the buttons on the
tunnel notification all ask for the PIN before turning a tunnel or auto-tunneling on or off.

## Screen Recording Protection <Android /> {/* #screen-recording-protection */}

Blocks screenshots and screen recording of screens that show keys or server
addresses. The main tunnel list is only protected while it's showing endpoints.

## Backup and Restore <Android /> {/* #backup-and-restore */}

**Backup and restore** in Settings saves all of WG Tunnel's data (tunnels, settings,
and auto-tunneling rules) to a single file in Downloads. Set a password to encrypt the backup, and
you'll need that same password to restore it.

A backup can only be restored on the same or a newer version of the app.

<Desktop /> Backup and restore isn't available on desktop yet. To save your tunnels, export them
instead (see [Import and Export](/docs/tunnels#import-and-export)).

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
