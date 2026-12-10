---
sidebar_position: 1
---

# Getting Started

WG Tunnel is a **third-party VPN client for WireGuard and AmneziaWG**. Like the [official WireGuard
apps](https://www.wireguard.com/install/), it doesn't come with servers, and WG Tunnel does not offer any hosting
services. You bring your own tunnel configuration, either from a server you host yourself or from a VPN provider.

:::warning
WG Tunnel does **not** offer VPN servers, hosting, or subscriptions. Anyone selling a VPN service under the WG Tunnel
name, including in Telegram channels, is not affiliated with the project.
:::

## Options

### Self-Hosting

One of the best options is to host your own WireGuard server on a **VPS** (Virtual Private Server) or at home.

Many home routers have WireGuard built in, which makes hosting at home straightforward. If your ISP uses **CGNAT**
(Carrier-Grade NAT), you can still self-host with WG Tunnel's **IP4P** support. See
[Self-Hosting Behind CGNAT with IP4P](/docs/guides/ip4p-self-hosting).

There are many suitable VPS hosting providers and guides for hosting your own server. A couple of popular starting
points:

- [wg-easy](https://github.com/wg-easy/wg-easy): a WireGuard server with a web interface, run with Docker. It also has
  [experimental AmneziaWG support](https://wg-easy.github.io/wg-easy/latest/advanced/config/amnezia/).
- [AmneziaVPN self-hosting](https://docs.amnezia.org/documentation/instructions/new-amneziawg-selfhosted): the
  AmneziaVPN app sets up an AmneziaWG server on your VPS over SSH, with no command line needed.

### VPN Service Providers

There are plenty of VPN providers to choose from.

To work with WG Tunnel, a provider must:
1. Support WireGuard or AmneziaWG.
2. Let you export tunnel configurations for use in third-party apps.

:::tip
Consider each provider's logging policy and privacy reputation before choosing.
:::

## Adding Your First Tunnel

1. Install WG Tunnel from the [Download](/download) page.
2. Get a `.conf` file (or a QR code) from your server or provider.
3. In the app, tap **+** and import it. See [Import and Export](/docs/tunnels#import-and-export) for
   every way to add a tunnel.
4. Turn the tunnel on.

From there, see [Features](/docs/features) for everything else WG Tunnel can do, like
[auto-tunneling](/docs/auto-tunneling) and the [kill switch](/docs/kill-switch).
