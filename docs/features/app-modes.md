---
sidebar_position: 4
slug: /app-modes
---

# App Modes

Choose how WG Tunnel runs your tunnels under **App mode** in Settings:

- **VPN**: A standard system-wide VPN. All traffic (or, on Android, the apps you choose with
  [split tunneling](/docs/split-tunneling)) goes through the tunnel.
- **Local proxy**: Runs the tunnel behind a proxy on your own device, so only apps you point at it use
  the tunnel. Useful for routing a browser, AdGuard, or other firewall apps through WG Tunnel, or for
  sharing the tunnel with other devices on your network. See [below](#proxy).
- **Lockdown** <Android />: Android's form of the [kill switch](/docs/kill-switch#android-lockdown).
  Traffic is blocked outside the tunnel at all times, even with no tunnel running.

<Desktop /> The [kill switch](/docs/kill-switch#desktop) is a separate toggle that works with either
VPN or Local proxy mode, so there's no Lockdown mode.

Android had a root-based kernel mode before 5.0.0; see the
[FAQ](/docs/faq#is-kernel-mode-support-planned-for-android-or-desktop) for why it was removed.

## Local Proxy {/* #proxy */}

Local proxy mode exposes the tunnel as a SOCKS5 and/or HTTP proxy on your own device, instead of
capturing system traffic. Point a proxy-aware app (like a browser) at it, or put another VPN,
filter, or firewall app in front of it. Each proxy's bind address and port can be changed in the
proxy settings.

```text
Apps
  │
  ▼
Local proxy (HTTP/SOCKS5)
  │
  ▼
Userspace tunnel (gVisor netstack)
  │
  ▼
WireGuard server
```

### Proxy Credentials

Set **Proxy credentials**, even if the proxy only listens on your own device. Without them, any app
on the device can find the proxy and use it, sending its own traffic through your tunnel or using it
to see the address your traffic leaves from. With credentials, only the apps you give them to can
use it.

### With AdGuard or a Firewall App

A common setup is to run [AdGuard](https://adguard.com) or another firewall app, and send its traffic
on through WG Tunnel:

1. In WG Tunnel, set **App mode** to **Local proxy**.
2. Tap **App mode** again to open **Proxy settings**. Make sure the SOCKS5 proxy is on (it is by
   default), note its bind address (`127.0.0.1:25344` unless you change it), and set
   [proxy credentials](#proxy-credentials).
3. Turn on your tunnel.
4. In the other app's outbound proxy settings, add a SOCKS5 proxy with the same address, port, and
   credentials.
5. In the other app, exclude WG Tunnel so its traffic isn't routed through the other app. In AdGuard,
   that's **App management → WG Tunnel → Route traffic through AdGuard**, turned off. Otherwise WG
   Tunnel's own connection to your server gets sent back into the proxy, in a loop, and the tunnel
   can't connect.

The other app filters your traffic first, then WG Tunnel carries it to your server.

<Android /> Only one app can hold Android's VPN service at a time. WG Tunnel's VPN and Lockdown modes
use it, but Local proxy doesn't, which leaves it free for AdGuard or another firewall app.

### Other Proxy Options

To share the tunnel with another device on the same network, like a laptop, set the bind address to
`0.0.0.0` and point that device at this device's IP address and the port. Anyone on that network can
then reach the proxy, so [proxy credentials](#proxy-credentials) are a must.

**Allow SOCKS4 clients** accepts SOCKS4 connections on the SOCKS5 proxy, for clients that only support
SOCKS4, which is common on Windows. SOCKS4 has no passwords, so it's only available when proxy
credentials are off.
