---
sidebar_position: 99
---

# Security Design

How WG Tunnel protects your tunnels, and what it trusts. For the features you turn on yourself, like
the app lock and encrypted backups, see [Security and Backup](/docs/security-and-backup).

## Open Source

Both apps are free and open source, with no trackers, analytics, or accounts. The Android app's
F-Droid flavor has [reproducible builds](/docs/android/platform-notes#verifying-your-download), so you
can confirm a download was built from the public code.

WG Tunnel's own code, for both apps and the [core](https://github.com/wgtunnel/core) they share, is
[MIT licensed](https://github.com/wgtunnel/core/blob/master/LICENSE). Code from other projects keeps its
own license, like the desktop firewall and routing code derived from Tailscale (BSD 3-Clause), listed
in the core's [NOTICE](https://github.com/wgtunnel/core/blob/master/NOTICE). Each app lists the open
source libraries it uses, and their licenses, under **Support → Licenses**.

## Native Apps

Both apps are native, with no web view or browser engine inside.

- **Android**: a native Android app, built with Kotlin and Jetpack Compose.
- **Desktop**: the app, the daemon, and the macOS Wi-Fi helper are compiled ahead of time into native
  executables with GraalVM Native Image, using Compose Multiplatform and the
  [Nucleus](https://nucleusframework.dev) framework. There's no Java runtime to install or bundle.
- **Tunnel engine**: on both, WireGuard and AmneziaWG run as native code compiled from Go, in the
  [core](https://github.com/wgtunnel/core) both apps share.

This matters for an app that runs all day in the background:

- **Light on resources**: the desktop builds are tuned for size and low memory. The app's memory is
  capped, it cleans up memory while idle, and it only redraws the parts of the window that change.
- **No web engine**: many desktop VPN apps are built with web frameworks like Electron or Tauri, which
  draw their interface with a browser engine. WG Tunnel draws its own, so there's no web content,
  scripting, or browser engine in the app, and less code that could be attacked.

## Desktop Architecture

The desktop app is split into parts with different privileges:

- **The app** runs as you, with no special privileges. It shows the UI and stores your tunnels and
  settings.
- **The daemon** is a background service that runs as root (or SYSTEM on Windows), since only a
  privileged process can create network interfaces, change routes, and set firewall rules. It starts
  at boot, so the [kill switch](/docs/kill-switch) works before you log in.
- <MacOS /> **The Wi-Fi helper** runs in your login session, because macOS only shares the
  connected Wi-Fi name with apps you've given Location Services permission. It reads the network name
  and passes it to the daemon for [auto-tunneling](/docs/auto-tunneling).

### Why the Daemon Always Runs

The daemon keeps running when you close or exit the app, and while no tunnel is on. Some VPN apps
only run their background service while a tunnel is up, but several of WG Tunnel's features need
something privileged watching at all times:

- **Kill switch**: blocks traffic while no tunnel is up, including at boot before you log in.
- **Auto-tunneling**: turns tunnels on, off, or switches them as your network changes, with the app
  closed.
- **Startup settings**: bring your tunnels and kill switch back at boot.
- **Tunnel recovery**: watches a running tunnel's health and recovers it in place.

The app runs as you without privileges, so it can't do any of this itself, and keeping the daemon
running means you're never asked for administrator permission just to turn a tunnel on. While idle,
it only waits for network changes and requests from the app.

If you'd still rather stop it while you're not using WG Tunnel, turn off your tunnels and the kill
switch first, since a kill switch left on keeps blocking traffic with the service stopped. Then:

- <Windows /> Run `net stop wgtunnel-daemon` as administrator, or stop **WG Tunnel Daemon** in the
  Services app.
- <Linux /> Run `sudo systemctl stop wgtunnel-daemon`. Add `sudo systemctl disable wgtunnel-daemon`
  to keep it from starting at boot.
- <MacOS /> Turn off WG Tunnel in **System Settings → General → Login Items & Extensions**.

Start it again the same way when you want to use WG Tunnel. Until then, the app shows that the daemon
isn't running, and tunnels, the kill switch, and auto-tunneling don't work. To remove the service
completely, see
[Removing the Background Service](/docs/desktop/background-service#removing-the-background-service).

### How the App Talks to the Daemon

The daemon is only reachable through a local socket file (a Unix domain socket, which Windows also
supports since Windows 10 version 1803). It never opens a network port, so nothing outside your
computer can reach it.

Every command is signed, so a program can't control your tunnels just by connecting to the socket:

1. The first time the app runs, it creates a random 256-bit key in a file in your account's app folder
   that only your account can read.
2. Each request is signed with that key (HMAC-SHA256), along with the time it was sent.
3. The daemon checks the key file before trusting it. It must sit in the app folder of the account
   that owns it, and be readable only by that account (or, on Windows, by administrators). A file
   anywhere else, or with looser permissions, is rejected.
4. The daemon rejects a request whose signature doesn't match, or that is more than 30 seconds old,
   so a captured request can't be replayed later.

The only unsigned request is the check for whether the daemon is running.

### What the Daemon Keeps

So it can bring tunnels back if the daemon restarts, the daemon keeps a copy of what was running. That
copy holds private keys, so it lives where only root or SYSTEM can read it, and it's discarded after a
reboot:

- **Linux**: `/run`, which is in memory and cleared at boot.
- **macOS**: `/var/run`, cleared at boot.
- **Windows**: `ProgramData`, restricted to SYSTEM and administrators, and encrypted for SYSTEM.

Your tunnel configs themselves are stored by the app, and
[encrypted at rest](/docs/security-and-backup#encrypted-storage) with a key from your system keyring.

### When the Daemon Stops

If the daemon stops while the kill switch is on, its firewall rules stay in place, so traffic stays
blocked instead of leaking. Removing them without the daemon needs administrator permission. See
[Background Service](/docs/desktop/background-service#status-messages).

For how the kill switch uses each system's firewall, and the leak window at boot on macOS, see
[Kill Switch](/docs/kill-switch#how-it-works).

## Reporting a Vulnerability

Please report security issues privately, as described in the
[security policy](https://github.com/wgtunnel/.github/blob/main/SECURITY.md), rather than in a public issue.
