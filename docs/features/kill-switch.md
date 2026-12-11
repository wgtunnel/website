---
sidebar_position: 7
slug: /kill-switch
---

# Kill Switch

Blocks all traffic outside the tunnel. It's on or off on its own, independent of whether a tunnel is
running, so there's no gap while a tunnel starts, recovers, or switches (see
[Deferred Endpoint Bootstrapping](/docs/deferred-endpoint-bootstrapping)).

The protection is the same on every platform, but it's set up differently. On Android it's the
**Lockdown** [app mode](/docs/app-modes), and on desktop it's a toggle that works with either app mode.

## Allow LAN Traffic

Lets local traffic bypass the kill switch, so printers, casting, and other devices on your network stay
reachable. It's called **Allow LAN traffic** on Android and **Local network sharing** on desktop.
Depending on your DNS setup, this can let DNS requests to a local resolver leak, so use it with care.

## Lockdown <Android /> {/* #android-lockdown */}

Lockdown keeps a VPN service running at all times that captures all device traffic and sends it
through the tunnel, or blocks it when no tunnel is up. Unlike Android's built-in "Block connections
without VPN", it can let LAN traffic bypass.

Lockdown settings:

- **Allow LAN traffic**: see [above](#allow-lan-traffic).
- **Dual-stack**: Gives Lockdown an IPv6 address, so apps can use IPv6 through the tunnel. Only turn
  this on if your tunnels support both IPv4 and IPv6. When it's off, apps only see IPv4.
- **Metered tunnel**: see [below](#metered-tunnel).

:::warning

With **Dual-stack** on, a tunnel that only has an IPv4 address (or only IPv6) has no connectivity.
Turn Dual-stack off before using a single-stack tunnel.

:::

Changing any of these settings while Lockdown is on restarts it to apply the change. For that moment
Lockdown isn't blocking anything, which is a brief leak window. Change them before you rely on
Lockdown, or while you're on a network you trust. Android's own "Block connections without VPN"
closes the window, if you have it on.

For Android's own always-on VPN and kill switch settings, see
[Startup and Quick Access](/docs/startup-and-quick-access#always-on-vpn).

```text
Device traffic
      │
      ▼
Lockdown VPN service (kill switch)
      │
      ▼
hev-socks5-tunnel
      │
      ▼
Local SOCKS5 proxy
      │
      ▼
Userspace tunnel (gVisor netstack)
      │
      ▼
WireGuard server
```

Looking up your server's address doesn't go through this chain. It uses a socket that bypasses it,
with whichever [peer resolution](/docs/dns#peer-resolution) method you've set, so a tunnel that isn't
up yet can't block its own lookup.

### Metered Tunnel <Android /> {/* #metered-tunnel */}

Marks the tunnel as metered, so apps treat it like mobile data (for example, pausing large downloads
and backups). Leave it off to follow your underlying network's metered status. It's in Lockdown
settings, and in each tunnel's settings for VPN mode.

## Desktop

The **Kill switch** toggle in Settings blocks all traffic outside the tunnel, with VPN or Local proxy mode,
whether or not a tunnel is running.

- **Local network sharing**: see [above](#allow-lan-traffic). It also applies to full tunnels when the
  kill switch is off.
- **Protect on system startup**: Blocks all traffic from the moment the WG Tunnel service starts at
  boot, before you log in, so nothing leaks before your tunnel comes back. On macOS there's a short gap
  at boot, see [below](#macos-limitations).

### How It Works

The daemon enforces the kill switch with the operating system's own firewall, in rules kept separate
from any of your own:

- <Windows /> Windows Filtering Platform rules, in WG Tunnel's own sublayer. With **Protect on system
  startup** on, they're kept as persistent rules, which Windows enforces at boot before any service
  starts, even after a crash or power loss.
- <Linux /> An `nftables` table of its own. With **Protect on system startup** on, a small early boot
  service puts the rules back before networking starts.
- <MacOS /> A `pf` anchor. The daemon loads it when it starts at boot, and loads it again if another
  program reloads the `pf` rules.

Only the daemon itself can reach your server outside the tunnel. That exception is tied to the daemon's
process, so another app can't use it to slip past the kill switch. Besides that, only local networks
(if you allow them) and the basics a network connection needs, like DHCP, get through.

If the daemon stops, its rules stay in place, so traffic stays blocked rather than leaking. See
[Background Service](/docs/desktop/background-service#status-messages) to remove them
when the daemon can't run.

### macOS Limitations <MacOS /> {/* #macos-limitations */}

These come from macOS itself and affect every VPN app that uses its firewall. Mullvad documents both
in its [known issues](https://github.com/mullvad/mullvadvpn-app/blob/main/docs/known-issues.md).

- **A short leak window at boot**: macOS clears `pf` rules on every reboot, and has no way to start a
  service before networking. Until the daemon starts and loads its rules, apps that start early can
  send traffic outside the tunnel. To avoid it, turn off Wi-Fi (or unplug Ethernet) before shutting
  down, and wait until your tunnel is connected before opening apps where it matters.
- **After a macOS update**: on the first start after a system update, macOS has been seen ignoring
  firewall rules for some traffic. Restarting once more after updating fixes it.
