---
sidebar_position: 7
slug: /kill-switch
---

# Kill Switch

Blocks all traffic outside the tunnel. It's on or off on its own, independent of whether a tunnel is
running, so there's no gap while a tunnel starts, recovers, or switches (see
[Deferred Endpoint Bootstrapping](/docs/deferred-endpoint-bootstrapping)).

The protection is the same on every platform, but it's set up differently: on Android it's the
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

### Metered Tunnel

Marks the tunnel as metered, so apps treat it like mobile data (for example, pausing large downloads
and backups). Leave it off to follow your underlying network's metered status. It's in Lockdown
settings, and in each tunnel's settings for VPN mode.

## Desktop

The **Kill switch** toggle in Settings blocks all traffic outside the tunnel, with VPN or Local proxy mode,
whether or not a tunnel is running.

- **Local network sharing**: see [above](#allow-lan-traffic). It also applies to full tunnels when the
  kill switch is off.
- **Protect on system startup**: Blocks all traffic from the moment the WG Tunnel service starts at
  boot, before you log in, so nothing leaks before your tunnel comes back.
