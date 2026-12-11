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

## Where It Applies

Every tunnel start works this way. That includes manual toggles,
[auto-tunneling](/docs/auto-tunneling), and [starting on boot](/docs/startup-and-quick-access), on
Android and desktop.

It's separate from the [kill switch](/docs/kill-switch), which also blocks traffic while no tunnel is
running. Once a tunnel is up, [Tunnel Recovery](/docs/tunnel-recovery) keeps it connected through
network changes and failures.
