---
sidebar_position: 3
slug: /multihop
---

# Multihop

Multihop sends a tunnel through a second tunnel, so your traffic is encrypted twice and reaches the
internet through two servers. WG Tunnel sets up both tunnels on your device, so the servers don't need
any multihop support, and you can mix WireGuard and AmneziaWG tunnels, servers, and providers freely.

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
server, goes through the entry alone. That traffic is encrypted only once, so it gets the same
protection as a regular single tunnel: it's hidden from your local network, but the entry server can
see where it's going.

## On-device vs. provider multihop

Some VPN providers offer multihop on their side: you pick a multihop server in their app or website
and get a normal config for it. WG Tunnel only sees a single tunnel, and the second hop happens on the
provider's servers. How private that is depends on how the provider does it:

- **Server-side relaying**: your tunnel ends at the first server, which decrypts your traffic and
  encrypts it again in a new tunnel to the second. The first server can see your traffic in between,
  so you only ever have one layer of encryption.
- **Forwarding**: the first server only passes your tunnel along to the second, without being able
  to read it. Your traffic stays private from the first server, but one provider runs both servers,
  so it can still link your IP address to your traffic.

Check your provider's documentation to see which kind it offers. With WG Tunnel's multihop, the entry
server can never read your traffic, as in the diagram above, and you choose who runs each hop.
