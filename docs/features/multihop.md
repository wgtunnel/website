---
sidebar_position: 3
slug: /multihop
---

# Multihop

Multihop sends a tunnel through a second tunnel, so your traffic reaches the internet through two
servers with layered encryption: one layer for each server. Both hops run on your device, so it
needs no support from either server, and you can mix WireGuard and AmneziaWG tunnels, servers, and
providers freely.

```text
Your device
  │  encrypted for the exit server, then again for the entry server
  ▼
Entry server   removes its own layer, but can't read what's inside
  │  still encrypted for the exit server
  ▼
Exit server    removes the last layer
  │
  ▼
Internet
```

## Setting it up

Open the settings of the tunnel you want to use as the exit, and under **Multihop**, set
**Entry tunnel** to the tunnel you want your traffic to go through first. Set it back to **None** to
use the tunnel on its own. In the tunnel list, a multihop tunnel shows which entry it goes
"via".

## What each server can see

- **The entry server** sees your real IP address and that you're connected to the exit server. It
  can't read your traffic.
- **The exit server** sees your traffic's destinations and the entry server's address, but not
  your real IP address.

Neither server alone can link you to what you're doing, unless both are run by the same operator
or the operators share information.

## Traffic that goes through only one hop

Each destination uses the hop whose `AllowedIPs` match it most specifically, and the exit when both
match equally. A range only the entry's `AllowedIPs` cover, such as a home network behind the entry
server, goes through the entry alone. That traffic is protected by the entry's encryption, but the
entry server can see it, as with a single tunnel.

## On-device vs. provider multihop

Some VPN providers offer their own multihop, set up with the provider instead of in WG Tunnel. To WG
Tunnel it looks like a single tunnel, and how private it is depends on how the provider built it:

- **Server-side relaying**: your tunnel ends at the first server, which decrypts your traffic and
  encrypts it again in a new tunnel to the second. The first server can see your traffic in between,
  so you only ever have one layer of encryption.
- **Forwarding**: the first server only passes your tunnel along to the second, without being able
  to read it. Your traffic stays private from the first server, but one provider runs both servers,
  so it can still link your IP address to your traffic.

Check your provider's documentation to see which kind it offers. With WG Tunnel's multihop, the entry
server can never read your traffic, as in the diagram above, and you choose who runs each hop.
