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

The **Kill switch** toggle in Settings works the same way on every platform, with either
[app mode](/docs/app-modes).

## Allow LAN Traffic

**Allow LAN traffic** lets local traffic bypass the kill switch, so printers, casting, and other
devices on your network stay reachable.

:::warning
If your DNS server is on your local network, like your router, DNS requests to it can go around the
tunnel while this is on.
:::

## Android <Android /> {/* #android */}

The kill switch keeps a VPN service running at all times. It captures all device traffic and sends it
through the tunnel, or blocks it when no tunnel is up.

Android has its own kill switch ("Block connections without VPN"), so why use this one?

- **Android TV and other devices without it**: Android TV doesn't have Android's kill switch
  setting, so WG Tunnel's kill switch is the only way to get one there.
- **LAN access**: Android's kill switch blocks your local network too. WG Tunnel's kill switch can let
  LAN traffic bypass, so printers, casting, and other local devices keep working.
- **Blocking with no tunnel running**: WG Tunnel's kill switch blocks traffic even when no tunnel is
  on. Android's kill switch needs WG Tunnel set as the always-on VPN to do the same.
- **Local proxy mode**: Android's kill switch blocks a proxy's traffic too. WG Tunnel's kill switch
  can protect your device while the tunnel runs as a proxy.

The kill switch runs inside WG Tunnel, so it only blocks traffic while its service is running. If the
service stops, like when Android stops it, traffic isn't blocked until it starts again. Android's kill
switch is enforced by the system itself, so it doesn't have this gap. The two can work together. Turn
on Android's kill switch as well to keep traffic blocked through those scenarios.

If another app takes Android's VPN permission, like another VPN app you start, WG Tunnel can't keep
the kill switch up. It turns the kill switch off and tells you, so you can turn it on again once WG
Tunnel has the permission back.

Kill switch settings:

- **Allow LAN traffic**: see [above](#allow-lan-traffic).
- **Dual-stack**: Gives the kill switch an IPv6 address, so apps can use IPv6 through the tunnel. When
  it's off, apps only see IPv4.
- **Metered tunnel**: see [below](#metered-tunnel).

:::warning

Only turn on **Dual-stack** if all your tunnels have both an IPv4 and an IPv6 address. With it on, a
tunnel that only has one of them has no connectivity. Android prefers IPv6 once the kill switch has an
IPv6 address, and traffic for the address type the tunnel lacks has nowhere to go. Turn Dual-stack off
before using a single-stack tunnel.

:::

:::warning

Changing these settings, or turning the kill switch on or off while a tunnel is running, swaps the VPN
interface Android uses. Some traffic can get out during the swap. Make these changes before you rely
on the kill switch, or while you're on a network you trust.

:::

For Android's own always-on VPN and kill switch settings, see
[Startup and Quick Access](/docs/startup-and-quick-access#always-on-vpn).

### In VPN Mode

Every tunnel runs behind the kill switch's VPN service, so switching tunnels or recovering one never
leaves a gap.

```text
Device traffic
      │
      ▼
Kill switch VPN service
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

#### Limitations {/* #limitations */}

Traffic in VPN mode goes through a local proxy on its way to the tunnel, so some things work
differently with the kill switch on:

- **Ping and traceroute don't work**: only TCP and UDP traffic is carried, so ping and other ICMP
  traffic gets no reply. Apps that check your connection with ping can show you as offline.
- **No incoming connections**: devices on the tunnel's network can't connect to your device, so
  hosting a server or reaching your device through the tunnel doesn't work.
- **A different device address**: apps see the kill switch's address (`10.0.0.1`), not the address
  from your tunnel's config.
- **Speed and battery**: the extra proxy step can make the tunnel slower and use more battery than VPN
  mode without the kill switch.
- **Split tunneling**: [split tunneling](/docs/split-tunneling) and per-tunnel metered settings aren't
  available, since all traffic goes through the kill switch's VPN service.

:::tip
If you need any of these, turn off WG Tunnel's kill switch and turn on Android's "Block connections
without VPN" instead. See [Startup and Quick Access](/docs/startup-and-quick-access#always-on-vpn).
:::

### In Local Proxy Mode

The kill switch blocks all app traffic. Apps can still reach the proxy locally, since that traffic
never leaves your device, and WG Tunnel's own connection to your server bypasses the kill switch.

```text
Apps using the proxy              Other apps
      │                                │
      ▼                                ▼
Local proxy (HTTP/SOCKS5)        Kill switch (blocked)
      │
      ▼
Userspace tunnel (gVisor netstack)
      │
      ▼
WireGuard server
```

:::note
The kill switch holds Android's VPN service, so another VPN or firewall app like AdGuard can't run at
the same time. See [With AdGuard or a Firewall App](/docs/app-modes#with-adguard-or-a-firewall-app).
:::

Other devices on your network can still use a [shared proxy](/docs/app-modes#other-proxy-options),
even with **Allow LAN traffic** off.

### Metered Tunnel <Android /> {/* #metered-tunnel */}

Marks the tunnel as metered, so apps treat it like mobile data (for example, pausing large downloads
and backups). Leave it off to follow your underlying network's metered status. With the kill switch on,
it's a single setting in the kill switch settings that applies to every tunnel. With it off, it's set
per tunnel in each tunnel's settings.

## Desktop

Kill switch settings:

- **Allow LAN traffic**: lets traffic to your local network through the kill switch, so
  printers, file shares, and other local devices stay reachable. See [above](#allow-lan-traffic). It
  only changes what the kill switch allows. A full tunnel (one with `AllowedIPs = 0.0.0.0/0, ::/0`)
  still sends local traffic into the tunnel, so to reach local devices while connected, also use
  [Exclude LAN](/docs/tunnels#exclude-lan-networks) in the tunnel's config.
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

Other devices on your network can still use a [shared proxy](/docs/app-modes#other-proxy-options),
even with **Allow LAN traffic** off.

- <Linux /> <MacOS /> The kill switch only opens the proxy's own ports, and only to local networks.
- <Windows /> The proxy runs inside the daemon, which the kill switch doesn't block. Windows Defender
  Firewall can still block other devices, so you may need to add an inbound rule for the proxy port.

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
