---
sidebar_position: 1
slug: /desktop/platform-notes
---

# Platform Notes

The desktop app shares its tunnel, DNS, and recovery engine with Android, so most of its features are
covered in [Features](/docs/features). This page covers what's specific to each desktop platform. See
the [Download page](/download) for install instructions.

A background service (the daemon) manages tunnels, routes, and the kill switch on every platform. See
[Background Service](/docs/desktop/background-service) for its status messages and how to remove it.
Tunnel data is [encrypted at rest](/docs/security-and-backup#encrypted-storage).

## Windows

Requires Windows 10 version 1803 (build 17134) or later, or Windows 11.

- **Architectures**: x64.
- **Service**: Installing WG Tunnel sets up the daemon as a Windows service, **WG Tunnel Daemon**,
  and starts it right away. It starts automatically with Windows, and Windows restarts it if it ever
  stops unexpectedly.
- **Kill switch**: Uses Windows Filtering Platform rules (see
  [How It Works](/docs/kill-switch#how-it-works)).

## macOS

Requires macOS 13 (Ventura) or later.

- **Architectures**: Apple Silicon (arm64). Intel Macs aren't supported.
- **Background service**: On first launch, macOS asks you to approve WG Tunnel's background service.
  The app links straight to **System Settings → General → Login Items & Extensions**. Remove it
  [before uninstalling](/docs/desktop/background-service#removing-the-background-service).
- **Wi-Fi names**: macOS only shares the connected Wi-Fi name with apps that have Location Services
  permission. [Auto-tunneling](/docs/auto-tunneling) Wi-Fi rules need it. WG Tunnel never tracks your
  location.
- **Virtual machines**: VMs using NAT (shared) networking, like UTM or Parallels, go through the
  tunnel. The kill switch lets their traffic into the tunnel, but blocks it from going out your
  regular connection, so with no tunnel up, VMs are blocked too.

## Linux

- **Architectures**: x86_64 and arm64.
- **Wayland**: The UI supports Wayland natively, and falls back to X11 automatically.
- **Firewall**: Requires `nftables` or `iptables-nft`.
- **Service**: The daemon starts at boot on `systemd`-based distributions. On Arch, following its
  packaging guidelines, the package doesn't enable the service, so start it once yourself:

  ```bash
  sudo systemctl enable --now wgtunnel-daemon.service
  ```

  Distributions without `systemd`, like those using OpenRC or runit, are supported too, but the
  package doesn't set up the service for them. You'll need to set up the daemon to start at boot with
  your init system.
- **Keyring**: Tunnel data is encrypted with a key kept in your Secret Service keyring (like GNOME
  Keyring or KWallet), if one is running and unlocked. Without a keyring, the key is saved in a file
  under `~/.local/share/wgtunnel/` that only your user account can read. A keyring is recommended,
  but not required.
