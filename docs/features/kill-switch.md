---
sidebar_position: 7
slug: /kill-switch
---

# Kill Switch

Blocks all traffic outside the tunnel. It stays on whether or not a tunnel is running, so nothing
leaks while a tunnel starts, recovers, or switches to another.

WG Tunnel's own connection to your server is the one exception, so a tunnel can still connect while
everything else is blocked. [Deferred Endpoint Bootstrapping](/docs/deferred-endpoint-bootstrapping)
explains how it looks up and reaches the server without opening a gap for other apps.

The protection is the same on every platform, but it's set up differently. On Android it's the
**Lockdown** [app mode](/docs/app-modes), and on desktop it's a toggle that works with either app mode.

## Allow LAN Traffic

Lets local traffic bypass the kill switch, so printers, casting, and other devices on your network stay
reachable. It's called **Allow LAN traffic** on Android and **Local network sharing** on desktop.

:::warning
If your DNS server is on your local network, like your router, DNS requests to it can go around the
tunnel while this is on.
:::

## Lockdown <Android /> {/* #android-lockdown */}

Lockdown keeps a VPN service running at all times that captures all device traffic and sends it
through the tunnel, or blocks it when no tunnel is up.

Android has its own kill switch ("Block connections without VPN"), so why use Lockdown?

- **Android TV and other devices without it**: Android TV doesn't have Android's kill switch
  setting, so Lockdown is the only way to get one there.
- **LAN access**: Android's kill switch blocks your local network too. Lockdown can let LAN traffic
  bypass, so printers, casting, and other local devices keep working.
- **Blocking with no tunnel running**: Lockdown blocks traffic even when no tunnel is on.
  Android's kill switch needs WG Tunnel set as the always-on VPN to do the same.

Lockdown runs inside WG Tunnel, so it only blocks traffic while its service is running. If the
service stops, like when it restarts after a settings change, or Android stops it, traffic isn't
blocked until it starts again. Android's kill switch is enforced by the system itself, so it doesn't
have this gap. The two can work together. Turn on Android's kill switch as well to keep traffic
blocked through those scenarios.

Lockdown settings:

- **Allow LAN traffic**: see [above](#allow-lan-traffic).
- **Dual-stack**: Gives Lockdown an IPv6 address, so apps can use IPv6 through the tunnel. When it's
  off, apps only see IPv4.
- **Metered tunnel**: see [below](#metered-tunnel).

:::warning

Only turn on **Dual-stack** if all your tunnels have both an IPv4 and an IPv6 address. With it on, a
tunnel that only has one of them has no connectivity. Android prefers IPv6 once Lockdown has an IPv6
address, and traffic for the address type the tunnel lacks has nowhere to go. Turn Dual-stack off
before using a single-stack tunnel.

:::

Changing any of these settings while Lockdown is on restarts it, which briefly leaves traffic
unblocked (see [above](#android-lockdown)). Change them before you rely on Lockdown, or while you're on
a network you trust.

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
and backups). Leave it off to follow your underlying network's metered status. In Lockdown it's a
single setting in Lockdown settings that applies to every tunnel. In VPN mode, it's set per tunnel in
each tunnel's settings.

## Desktop

The **Kill switch** toggle in Settings blocks all traffic outside the tunnel, whether or not a tunnel
is running, and works in every app mode.

- **Local network sharing**: lets traffic to your local network through the kill switch, so
  printers, file shares, and other local devices stay reachable. It also applies to every full tunnel
  (one with `AllowedIPs = 0.0.0.0/0, ::/0`), keeping local traffic out of the tunnel even with the kill
  switch off. See [above](#allow-lan-traffic).
- **Protect on system startup**: Blocks all traffic from the moment the WG Tunnel service starts at
  boot, before you log in, so nothing leaks before your tunnel comes back. On macOS there's a short gap
  at boot, see [below](#macos-limitations).

### How It Works

The daemon enforces the kill switch with your operating system's built-in firewall. It keeps its rules
in their own section, so it doesn't touch any firewall rules you or other apps have set up:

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
