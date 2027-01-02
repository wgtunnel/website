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
protection as a regular single tunnel. It's hidden from your local network, but the entry server can
see where it's going.

## Split tunneling {/* #split-tunneling */}

<Desktop /> The exit tunnel's [split tunneling](/docs/split-tunneling#desktop) and the blocked apps
apply to both hops. The entry tunnel's app list is ignored, so if the entry connects through another
app, such as a proxy, add that app to the exit tunnel's bypassed apps to keep its traffic from
looping back into the tunnel.

<Android /> Android gives a VPN a single app list, so in multihop one list covers both hops:

- **The exit tunnel's** [split tunneling](/docs/split-tunneling) applies.
- **Apps the entry tunnel bypasses** stay outside the VPN for both hops. If the entry tunnel
  connects through another app, such as a proxy, bypassing that app stops its traffic from looping
  back into the tunnel.
- **The entry tunnel's tunneled apps** are ignored. If the entry tunnels only certain apps, the exit's
  split tunneling still decides which apps use the VPN.

If the exit tunnels only certain apps and the entry bypasses all of them, no apps are left to use
the VPN. The tunnel won't start, and shows an error instead.

The exit tunnel's split tunneling settings show what the entry changes, and while the tunnel is
running, its live config lists the apps in use.

:::note
With global split tunneling on, its app list applies to both hops.
:::

## On-device vs. provider multihop

Some VPN providers offer multihop on their side. You pick a multihop server in their app or website
and get a normal config for it. WG Tunnel only sees a single tunnel, and the second hop happens on the
provider's servers. How private that is depends on which of two approaches the provider uses.

- **Server-side relaying**: your tunnel ends at the first server, which decrypts your traffic and
  encrypts it again in a new tunnel to the second. The first server can see your traffic in between,
  so you only ever have one layer of encryption.
- **Forwarding**: the first server only passes your tunnel along to the second, without being able
  to read it. Your traffic stays private from the first server, but one provider runs both servers,
  so it can still link your IP address to your traffic.

Check your provider's documentation to see which kind it offers. With WG Tunnel's multihop, the entry
server can never read your traffic, as in the diagram above, and you choose who runs each hop.
