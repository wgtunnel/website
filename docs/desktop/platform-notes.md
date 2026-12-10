---
sidebar_position: 1
slug: /desktop/platform-notes
---

# Platform Notes

The desktop app shares its tunnel, DNS, and recovery engine with Android, so most of its features are
covered in [Features](/docs/features). This page covers what's specific to each desktop platform. See
the [Download page](/download) for install instructions.

On every platform, a background service (the daemon) manages tunnels, routes, and the kill switch. It
starts at boot, so the [kill switch](/docs/kill-switch#desktop) and
[startup settings](/docs/startup-and-quick-access#desktop) work before and after you log in. Tunnel
data is [encrypted at rest](/docs/security-and-backup#encrypted-storage).

## Windows

The daemon runs as a Windows service, and the kill switch uses Windows Filtering Platform rules.
Install with the installer, WinGet, or Chocolatey.

## macOS

Requires macOS 13 (Ventura) or later, on Apple Silicon. Intel Macs aren't supported yet.

- **Background service**: On first launch, macOS asks you to approve WG Tunnel's background service.
  The app links straight to **System Settings → General → Login Items & Extensions**.
- **Wi-Fi names**: macOS only shares the connected Wi-Fi name with apps that have Location Services
  permission. [Auto-tunneling](/docs/auto-tunneling) Wi-Fi rules need it. WG Tunnel never tracks your
  location.
- **Virtual machines**: VMs using NAT (shared) networking, like UTM or Parallels, go through the
  tunnel, and the kill switch doesn't block them.

## Linux

- **Architectures**: x86_64 and arm64.
- **Wayland**: The UI supports Wayland natively, and falls back to X11 automatically.
- **Firewall**: Requires `nftables` or `iptables-nft`.
- **Service**: The daemon starts at boot on `systemd`-based distributions. On other init systems it
  installs, but you need to start it yourself.
- **Keyring**: Tunnel data is encrypted with a key from your Secret Service keyring (like GNOME
  Keyring or KWallet), which must be running and unlocked.
- **No bundled JDK**: The app ships as a native image.
