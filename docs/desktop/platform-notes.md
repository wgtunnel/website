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
- **Private files**: Exports, like tunnels, logs, and backups, and WG Tunnel's data folder can only
  be read by your user account.
- **Virtual machines**: VMs using NAT (shared) networking, like UTM or Parallels, go through the
  tunnel. The kill switch lets their traffic into the tunnel, but blocks it from going out your
  regular connection, so with no tunnel up, VMs are blocked too.

## Linux

- **Architectures**: x86_64 and arm64.
- **Wayland**: The UI supports Wayland natively, and falls back to X11 automatically.
- **Title bar**: **Title bar** (under **Appearance**) is **Automatic** by default, which hides the
  app's title bar on tiling window managers like Hyprland or Sway. Choose **Show** or **Hide** to
  override it.
- **Private files**: Exports, like tunnels, logs, and backups, and WG Tunnel's data folder can only
  be read by your user account.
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

## Verifying Your Download

GitHub lists each file's SHA-256 next to it on the
[release page](https://github.com/wgtunnel/desktop/releases). Comparing it with `sha256sum` on Linux
or macOS, or `Get-FileHash` in PowerShell, confirms your download matches the file on GitHub, but
not who built it. The checks below confirm the file comes from WG Tunnel.

- **Windows**: The installer and the portable app are Authenticode signed. Check the file's
  **Properties → Digital Signatures**, or run `Get-AuthenticodeSignature` in PowerShell.
- **macOS**: The app is signed with a Developer ID and notarized by Apple, and macOS checks this when
  you open it.
- **Linux**: Installing through apt, Copr, or the AUR verifies the package for you. For a file
  downloaded from [GitHub releases](https://github.com/wgtunnel/desktop/releases), each release
  includes a `SHA256SUMS` file signed with WG Tunnel's release key. Download `SHA256SUMS` and
  `SHA256SUMS.asc` next to your file, then run:

  ```bash
  curl -fsSL https://apt.wgtunnel.com/wgtunnel-archive-keyring.asc | gpg --import
  gpg --verify SHA256SUMS.asc SHA256SUMS
  sha256sum --check --ignore-missing SHA256SUMS
  ```

  `gpg --verify` should report a **Good signature** made with key
  `21A75575BFAF91C304A72DA582217F0566F9B4A5`. If it names a different key, don't trust the download.
  The same fingerprint is in each release's notes and on
  [keyserver.ubuntu.com](https://keyserver.ubuntu.com/pks/lookup?search=0x21A75575BFAF91C304A72DA582217F0566F9B4A5&op=index).
  gpg also warns that the key isn't certified with a trusted signature. That's expected for a key
  you haven't signed yourself, so the fingerprint check is what counts.
