---
sidebar_position: 10
slug: /deferred-endpoint-bootstrapping
---

# Deferred Endpoint Bootstrapping

As soon as you turn on a tunnel, the traffic it covers is protected, even before it has connected.
You can even turn one on with no network connection at all, and it connects by itself the moment you're
online.

## The Problem With Most Clients

A config's `Endpoint` is usually a hostname (`my-server.com:51820`). Most clients look it up *before*
bringing up the tunnel, routes, and firewall rules, which causes two problems:

- **You leak while it resolves.** Until the lookup finishes, traffic goes out unprotected. On a slow
  network, that can take several seconds or longer.
- **A failed lookup means no tunnel.** With a blocked resolver, a captive portal, or no network yet,
  the client gives up, and you have no protection until you retry by hand.

## How WG Tunnel Does It

WG Tunnel does it the other way around. It brings up the tunnel interface, routes, and firewall rules
*first*, then resolves the server's address in the background, retrying until it succeeds. This solves
both problems:

1. **Protection is immediate.** There's no window where traffic is exposed, and no dependency on DNS
   working.
2. **The tunnel always comes up.** A flaky network, an unreachable DNS server, or no network at all
   can't stop it from starting.

How much is protected depends on your config. Traffic the tunnel's `AllowedIPs` cover waits for the
tunnel instead of leaking, and nothing else is affected:

- **A full tunnel** (`AllowedIPs = 0.0.0.0/0, ::/0`) blocks all traffic until it connects, like a
  kill switch while it starts.
- **A partial tunnel** only holds back the ranges it covers, and other traffic uses your normal
  connection as usual. The same goes for apps left out by [split tunneling](/docs/split-tunneling).

For example, turn a tunnel on in airplane mode. The moment a network becomes available, WG Tunnel
resolves the server and connects, with no need to toggle anything.

The server is looked up with your [peer resolution](/docs/dns#peer-resolution) method, over a
connection that bypasses the tunnel, so a tunnel that isn't up yet can't block its own lookup.

```text
Tunnel turned on
      │
      ▼
Tunnel interface, routes, and firewall rules come up
(traffic the tunnel covers is held from here on)
      │
      ▼
Wait for a network
      │
      ▼
Resolve the server, and the tunnel DNS server if it's a hostname ◄──┐
(peer resolution method, bypassing the tunnel)                      │
      │                                                             │
      ├── failed ──► wait, then retry ──────────────────────────────┘
      │
      ▼ resolved
Handshake with the server
      │
      ▼
Connected: held traffic flows through the tunnel
```

### Retrying

Lookups are retried until they succeed, for as long as the tunnel is on:

- With no network, WG Tunnel waits for one instead of retrying.
- After a failed attempt, it waits half a second before the next one, doubling the wait each time up
  to 30 seconds.
- A config with several peers keeps the ones already resolved, and the wait goes back to half a
  second whenever one more resolves.

Peers with an IP address as their `Endpoint` are never looked up, so a tunnel that only has those
connects without this step.

### How Lookups Bypass the Tunnel

While the tunnel starts, its routes and the kill switch already capture traffic, so the server lookup
has to go around both. Each platform does this a little differently. Only WG Tunnel's own lookups get
this exception, so other apps can't use it to slip past the tunnel.

- <Android /> How the lookup gets out depends on the
  [resolution method](/docs/dns#how-lookups-work):
  - **System DNS**: the lookup is sent with Android's resolver for your current network (Wi-Fi or
    mobile data), not the VPN network.
  - **Custom DoH, DoT, or plain resolver**: WG Tunnel opens its own socket and marks it with Android's
    VPN protection (`VpnService.protect`), which only the VPN app can do, so the socket skips the VPN.
    In Local proxy mode without Lockdown, there's no VPN to skip, so it's a regular socket.
- <Linux /> Lookup sockets get a firewall mark that only a process with network admin rights, like the
  daemon, can set. A routing rule sends marked traffic to your regular routing table instead of the
  tunnel's, and the kill switch's `nftables` rules let it through.
- <Windows /> Lookup sockets are bound to your physical network interface instead of the tunnel's,
  and the kill switch's WFP rules permit the daemon, identified by its executable.
- <MacOS /> Lookup sockets are bound to your physical network interface and tagged with a
  traffic-class value. The kill switch's `pf` rules only let tagged traffic through when it comes from
  a root process, which is how the daemon runs.

On every platform the lookup uses your peer resolution method, so it's encrypted with DoH or DoT, and
plain with System DNS, where your network's DNS server sees the server's hostname.

The same mechanism is used every time WG Tunnel looks a server up again while a tunnel is running,
for [Dynamic DNS Recovery](/docs/tunnel-recovery#dynamic-dns-recovery) and when
[Tunnel Recovery](/docs/tunnel-recovery) restarts a tunnel with fresh addresses. Those lookups have a
time limit instead of retrying forever, since the tunnel is already up.

## Where It Applies

Every tunnel start works this way. That includes manual toggles,
[auto-tunneling](/docs/auto-tunneling), and [starting on boot](/docs/startup-and-quick-access), on
Android and desktop.

It's separate from the [kill switch](/docs/kill-switch), which also blocks traffic while no tunnel is
running. Once a tunnel is up, [Tunnel Recovery](/docs/tunnel-recovery) keeps it connected through
network changes and failures.
