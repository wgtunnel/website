---
sidebar_position: 11
slug: /tunnel-recovery
---

# Tunnel Recovery

WG Tunnel is built to keep you protected and connected through network changes, server changes, and
unreliable connections, without ever opening a leak window. This page covers how a running tunnel
recovers. For how a tunnel starts, see
[Deferred Endpoint Bootstrapping](/docs/deferred-endpoint-bootstrapping). To have auto-tunneling
switch to another tunnel when a server stays unreachable, see
[Tunnel Fallback](/docs/auto-tunneling#tunnel-fallback).

## Seamless Recovery

Recovers from handshake failures or network changes by bouncing the connection alone, without ever
tearing down the tunnel interface or the kill switch. Traffic stays locked down the entire time.

Many VPN apps recover by tearing down the whole tunnel, interface and routes included, and setting it
up again, which creates a **leak window**. While the interface is gone, your traffic goes out over your regular network, unencrypted by the VPN and with
your real IP address. Every recovery, like on each network switch, opens it again. Only a separate
kill switch or the system's own VPN lockdown closes it. WG Tunnel's recovery never opens that window
in the first place.

### Recovery Bounce Delay

How long to wait after a failure is detected before bouncing the connection. Shorter delays recover
faster but risk reacting to brief, self-resolving blips; longer delays are more tolerant of flaky
networks at the cost of a slower recovery.

To see recovery at work, turn on **Recovery attempts** under **Appearance → Tunnel details**. It shows
how many times a running tunnel has recovered.

## Dynamic DNS Recovery

A per-tunnel setting for servers with a dynamic IP. When the tunnel fails, WG Tunnel looks up the
server's hostname again to check whether its address has changed.

That lookup can't go through the tunnel, since the tunnel can't reach the server. So WG Tunnel sends
this one lookup around the tunnel, over your regular network, even when the kill switch is on. The
rest of your traffic stays in the tunnel. It works the same way as the lookup when a tunnel starts,
see [How Lookups Bypass the Tunnel](/docs/deferred-endpoint-bootstrapping#how-lookups-bypass-the-tunnel)
for each platform. It uses your [peer resolution](/docs/dns#peer-resolution) method. With DoH or DoT, the lookup is encrypted. With system DNS, your network's DNS server sees the
server's hostname.

If the address has changed, WG Tunnel updates the peer's endpoint to the new address in place. The
tunnel stays up the whole time, so nothing leaks, and it reconnects quickly since only the peer is
updated instead of restarting the whole tunnel.

## IPv6 Fallback and Restore

These settings choose which of the server's addresses (the peer endpoint) WG Tunnel connects to, IPv4
or IPv6. They don't affect traffic inside the tunnel. Which addresses get routed through it still
comes from the tunnel's `Address` and `AllowedIPs`, whichever endpoint address is in use.

Two per-tunnel settings:

- **Prefer IPv6**: Connects to the server over IPv6 when the network supports it, and falls back to
  IPv4 on its own if IPv6 isn't available or keeps failing.
- **Restore IPv6** (needs Prefer IPv6): While a tunnel is healthy on IPv4 and IPv6 becomes available,
  switches the connection back to IPv6 without dropping the tunnel.

Everything in this section applies to servers set by hostname. A server set by IP address is always
used as written.

### Choosing an Address

When a tunnel starts, WG Tunnel looks up both the server's IPv4 and IPv6 addresses. With **Prefer
IPv6** on and a network that has IPv6, it connects over IPv6. Otherwise it uses IPv4, and only uses
IPv6 if the server has no IPv4 address.

### Cached Lookups

The lookup results are kept for as long as the tunnel runs, and switching between IPv4 and IPv6 uses
them first. WG Tunnel only looks the server up again when they're missing the address it needs, like
an IPv6 address after starting on a network without IPv6. If a new lookup only returns IPv6 addresses
on a network without IPv6, the last known IPv4 addresses are kept, so there's still one to fall back
to.

Like every server lookup, these go around the tunnel using your
[peer resolution](/docs/dns#peer-resolution) method.

### Switching Between IPv4 and IPv6

Every switch happens in place, without restarting the tunnel, so nothing leaks.

- **Network without IPv6**: If you move to a network without IPv6 while connected over IPv6, WG
  Tunnel switches to IPv4 a few seconds later, without waiting for the connection to fail.
- **IPv4 fallback**: If the tunnel fails while on IPv6, it switches to IPv4. This runs once per
  network.
- **IPv6 fallback**: If the tunnel keeps failing on IPv4 and the server has an IPv6 address, it tries
  IPv6. If that doesn't connect either, it goes back to IPv4.
- **Restore IPv6**: While the tunnel is healthy on IPv4 and the network has IPv6, it switches to IPv6
  after a few seconds. It tries once per network. If IPv6 then fails, the IPv4 fallback can run
  again.

Both fallbacks work whether or not **Prefer IPv6** is on, so a broken path in one family never leaves
the tunnel stuck.

### With Dynamic DNS Recovery

When a tunnel fails, recovery tries each step in order, waiting a few seconds after each to see if
the tunnel comes back:

1. [Dynamic DNS Recovery](#dynamic-dns-recovery), if it's on. It looks the server up again and stays
   on the family the tunnel is using, or moves to IPv4 if the network has no IPv6. The new results
   replace the cached ones, so the next steps use the server's current addresses.
2. The IPv4 fallback, if the tunnel is on IPv6.
3. The IPv6 fallback, if the tunnel is on IPv4.
4. A [seamless recovery](#seamless-recovery) bounce. With Dynamic DNS Recovery on, the bounce looks
   the server up again too. Without it, the bounce uses the cached addresses.
