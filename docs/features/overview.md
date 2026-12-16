---
sidebar_position: 0
slug: /features
title: Features
---

import FeatureLegend from '@site/src/components/FeatureLegend';

# Features

Everything WG Tunnel can do, and where it's available. Android and desktop (Windows, macOS, and Linux)
share the same [core](https://github.com/wgtunnel/core), so most features work the same way everywhere. Where they differ, this page covers it in an **Android** or **Desktop** section.

> Features without a link are simple enough that the app explains them on its own.

<FeatureLegend />

## Tunnels

| Feature | What it does | Android | Desktop |
|---|---|:---:|:---:|
| [WireGuard and AmneziaWG](/docs/tunnels) | One engine for both, fully compatible with standard WireGuard configs | ✓ | ✓ |
| [Import and export](/docs/tunnels#import-and-export) | Add tunnels from a file, zip, clipboard, URL, or QR code, and export them back out | ✓ | ✓¹ |
| [Tunnel groups](/docs/tunnels#tunnel-list) | Organize tunnels into groups, and export a group at once | ✓ | ✓ |
| [Rotate keys](/docs/tunnels#rotate-keys) | Generate a new key pair for a tunnel | ✓ | ✓ |
| [Live configuration](/docs/tunnels#live-configuration) | See the config a running tunnel is actually using | ✓ | ✓ |
| [Multihop](/docs/multihop) | Send a tunnel through another tunnel, on your device | ✓ | ✓ |
| [Pre-Up / Post-Down scripts](/docs/tunnels#pre-up-and-post-down-scripts) | Run commands when a tunnel starts or stops | Root | ✓ |
| [Apply to all tunnels](/docs/tunnels#apply-to-all-tunnels) | Override every tunnel's Amnezia values, DNS servers, and (on Android) split tunneling with one set | ✓ | ✓ |
| [Tunnel details](/docs/tunnels#tunnel-list) | Choose what's shown under a running tunnel: status, uptime, peer, endpoint, recovery attempts | ✓ | ✓ |
| Tunnel statistics | Live transfer stats on the tunnel list, with an adjustable refresh rate | ✓ | ✓ |
| [Ping servers](/docs/tunnels#tunnel-list) | Check which of your servers respond, from the tunnel list | ✓ | — |

¹ Desktop imports from a file, zip, or the clipboard.

## Privacy and censorship

| Feature | What it does | Android | Desktop |
|---|---|:---:|:---:|
| [AmneziaWG obfuscation](/docs/amneziawg) | Resist DPI-based blocking with junk packets, padding, and custom headers | ✓ | ✓ |
| [Amnezia Compatibility](/docs/amneziawg#quick-actions) | One-tap obfuscation that still works with a standard WireGuard server | ✓ | ✓ |
| [Mimic protocols](/docs/amneziawg#quick-actions) | Disguise the start of a connection as QUIC, DNS, SIP, or STUN | ✓ | ✓ |
| [Kill switch](/docs/kill-switch) | Block all traffic outside the tunnel, even when no tunnel is running | ✓ | ✓ |
| [Encrypted and split DNS](/docs/dns) | DoH/DoT, split DNS by domain, and control over stray DNS requests | ✓ | ✓ |
| [Encrypted peer resolution](/docs/dns#peer-resolution) | Resolve your server's hostname over DoH or DoT | ✓ | ✓ |
| [Strict split tunneling](/docs/split-tunneling#strict-split-tunneling) | Stop excluded apps from sending traffic through the tunnel to learn your server's IP | ✓ | — |
| Packet TTL | Set the TTL of outgoing packets, mainly to hide hotspot sharing from your carrier | ✓² | ✓ |

² Not in the [Google Play build](/docs/android/platform-notes#app-flavors).

## Connection and reliability

| Feature | What it does | Android | Desktop |
|---|---|:---:|:---:|
| [Deferred endpoint bootstrapping](/docs/deferred-endpoint-bootstrapping) | Traffic is protected the moment a tunnel starts, even before the server is reachable | ✓ | ✓ |
| [Seamless recovery](/docs/tunnel-recovery#seamless-recovery) | Reconnect after failures or network changes without dropping protection | ✓ | ✓ |
| [Dynamic DNS recovery](/docs/tunnel-recovery#dynamic-dns-recovery) | Follow a server whose dynamic DNS address changes | ✓ | ✓ |
| [IPv6 fallback and restore](/docs/tunnel-recovery#ipv6-fallback-and-restore) | Connect to the server (peer endpoint) over IPv4 when IPv6 fails, and switch back when it returns. Doesn't change traffic inside the tunnel | ✓ | ✓ |
| [IP4P endpoints](/docs/guides/ip4p-self-hosting) | Connect to a self-hosted server behind CGNAT | ✓ | ✓ |

## Modes and routing

| Feature | What it does | Android | Desktop |
|---|---|:---:|:---:|
| [App modes](/docs/app-modes) | VPN, Local proxy, and (on Android) Lockdown | ✓ | ✓ |
| [Local proxy](/docs/app-modes#proxy) | Expose a tunnel as a local SOCKS5 or HTTP proxy | ✓ | ✓ |
| [Split tunneling](/docs/split-tunneling) | Choose which apps use the tunnel | ✓ | — |
| [DisallowedIPs](/docs/tunnels#disallowedips) | Keep ranges out of the tunnel without calculating AllowedIPs by hand | ✓ | ✓ |
| [LAN access](/docs/kill-switch#allow-lan-traffic) | Keep printers and other local devices reachable | ✓ | ✓ |
| [Metered tunnel](/docs/kill-switch#metered-tunnel) | Make apps treat the tunnel like mobile data | ✓ | N/A |
| [Work profiles and private space](/docs/android/work-profiles) | Run a separate tunnel in a work profile or private space | ✓ | N/A |

## Automation

| Feature | What it does | Android | Desktop |
|---|---|:---:|:---:|
| [Auto-tunneling](/docs/auto-tunneling) | Turn tunnels on, off, or switch them based on Wi-Fi, Ethernet, or (on Android) mobile data | ✓ | ✓ |
| [Wi-Fi detection methods](/docs/auto-tunneling#wi-fi-detection-method-android-only) | Read the Wi-Fi name without location permission, using Shizuku or root | ✓ | N/A |
| [Start on boot or login](/docs/startup-and-quick-access) | Bring your tunnel or auto-tunneling back after a restart | ✓ | ✓ |
| [Remote control](/docs/android/integrations#remote-app-control-with-intents) | Control tunnels from Tasker, MacroDroid, and similar apps | ✓ | — |

## Quick access

| Feature | What it does | Android | Desktop |
|---|---|:---:|:---:|
| [Home screen widget](/docs/startup-and-quick-access#home-screen-widget) | Connect and disconnect tunnels from the home screen | ✓ | N/A |
| [Quick settings tiles](/docs/startup-and-quick-access#quick-settings-tiles) | Toggle a tunnel or auto-tunneling from the notification shade | ✓ | N/A |
| [App shortcuts](/docs/startup-and-quick-access#app-shortcuts) | Quick actions on the app icon | ✓ | N/A |
| [System tray](/docs/startup-and-quick-access#system-tray) | Run in the tray, with an icon that shows tunnel status | N/A | ✓ |

## App

| Feature | What it does | Android | Desktop |
|---|---|:---:|:---:|
| [App lock](/docs/security-and-backup#app-lock) | Require your device lock or a PIN to open the app or control tunnels from the widget, tiles, shortcuts, and notification | ✓ | — |
| [Screen recording protection](/docs/security-and-backup#screen-recording-protection) | Block screenshots of screens showing keys or server addresses | ✓ | — |
| [Backup and restore](/docs/security-and-backup#backup-and-restore) | Back up all app data, optionally protected with a password | ✓ | — |
| [Encrypted storage](/docs/security-and-backup#encrypted-storage) | Tunnel configs are encrypted at rest, with the key in your system keyring | — | ✓ |
| Tunnel notification | Pick what the tunnel notification shows, and pin it to the status bar with live updates | ✓ | N/A |
| In-app updates | Check for, download, and install new versions in the app (on Android, standalone builds only) | ✓ | ✓ |
| Local logging | Keep logs on the device with a live viewer, and export them for bug reports | ✓ | ✓ |
| Themes and languages | Light, dark, and system themes (plus AMOLED and dynamic color on Android), and the app's translations | ✓ | ✓ |
