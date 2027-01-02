---
sidebar_position: 4
slug: /app-modes
---

# App Modes

Choose how WG Tunnel runs your tunnels under **App mode** in Settings:

- **VPN**: A standard system-wide VPN. All traffic, or the apps you choose with
  [split tunneling](/docs/split-tunneling), goes through the tunnel.
- **Local proxy**: Runs the tunnel behind a proxy on your own device, so only apps you point at it use
  the tunnel. Useful for routing a browser, AdGuard, or other firewall apps through WG Tunnel, or for
  sharing the tunnel with other devices on your network. See [below](#proxy).

The [kill switch](/docs/kill-switch) is a separate toggle that works with either mode.

Android had a root-based kernel mode before 5.0.0; see the
[FAQ](/docs/faq#is-kernel-mode-support-planned-for-android-or-desktop) for why it was removed.

## Local Proxy {/* #proxy */}

Local proxy mode exposes the tunnel as a SOCKS5 and/or HTTP proxy on your own device, instead of
capturing system traffic. Point a proxy-aware app (like a browser) at it, or put another VPN,
filter, or firewall app in front of it. Each proxy's bind address and port can be changed in the
proxy settings.

<Desktop /> If another app already uses a proxy's port, the tunnel doesn't start, and the error names
the port so you can choose a different one.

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
on through WG Tunnel. On Android, the [AdGuard integration](#adguard) sets up AdGuard for you. For
other apps, or to set it up by hand:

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

#### AdGuard Integration <Android /> {/* #adguard */}

When set up by hand, AdGuard keeps sending traffic to WG Tunnel's proxy after the tunnel stops, which cuts
off your connection until you turn AdGuard's proxy off. The **AdGuard integration** (in **Proxy
settings**) now handles this scenario seamlessly. It points AdGuard's outbound proxy at WG Tunnel's SOCKS5 proxy, with
your credentials, when a proxy tunnel starts, and turns it off just before the last proxy tunnel
stops. Switching tunnels keeps it on.

1. In AdGuard, find its automation password. AdGuard creates one for you (see AdGuard's
   [automation guide](https://adguard.com/kb/adguard-for-android/solving-problems/tasker/)).
2. In WG Tunnel, set **App mode** to **Local proxy**, open **Proxy settings**, turn on **AdGuard
   integration**, and enter the automation password.
3. In AdGuard, turn off **App management → WG Tunnel → Route traffic through AdGuard**, as in step 5
   above.
4. Turn on your tunnel.

AdGuard can't use proxy credentials that contain `&` or `=`, so choose others if yours do. A proxy
bound to `0.0.0.0` is given to AdGuard as `127.0.0.1`.

<Android /> Only one app can hold Android's VPN service at a time. WG Tunnel's VPN mode and its
[kill switch](/docs/kill-switch#android) use it, but Local proxy doesn't, which leaves it free for
AdGuard or another firewall app. Keep the kill switch off for this setup.

### Other Proxy Options

To share the tunnel with another device on the same network, like a laptop, set the bind address to
`0.0.0.0` and point that device at this device's IP address and the port. Anyone on that network can
then reach the proxy, so [proxy credentials](#proxy-credentials) are a must. This works with the
[kill switch](/docs/kill-switch) on too.

SOCKS5 UDP uses the same port number as the SOCKS5 proxy, so one firewall rule for that port covers
both TCP and UDP.

:::note
If another app already uses that port for UDP, the SOCKS5 proxy can't start. Pick a different port.
:::

**Allow SOCKS4 clients** accepts SOCKS4 connections on the SOCKS5 proxy, for clients that only support
SOCKS4, which is common on Windows. SOCKS4 has no passwords, so it's only available when proxy
credentials are off.
