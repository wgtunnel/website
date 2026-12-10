---
sidebar_position: 11
slug: /tunnel-recovery
---

# Tunnel Recovery

WG Tunnel is built to keep you protected and connected through network changes, server changes, and
unreliable connections, without ever opening a leak window. This page covers how a running tunnel
recovers. For how a tunnel starts, see
[Deferred Endpoint Bootstrapping](/docs/deferred-endpoint-bootstrapping).

## Seamless Recovery

Recovers from handshake failures or network changes by bouncing the connection alone, without ever
tearing down the tunnel interface or the kill switch. Traffic stays locked down the entire time, so a
recovery cycle never opens a leak window the way a full tunnel restart would.

### Recovery Bounce Delay

How long to wait after a failure is detected before bouncing the connection. Shorter delays recover
faster but risk reacting to brief, self-resolving blips; longer delays are more tolerant of flaky
networks at the cost of a slower recovery.

To see recovery at work, turn on **Recovery attempts** under **Appearance → Tunnel details**. It shows
how many times a running tunnel has recovered.

## Dynamic DNS Recovery

A per-tunnel setting for servers with a dynamic IP. When the tunnel fails, WG Tunnel looks up the
server's hostname again, using your [peer resolution](/docs/dns#peer-resolution) method. If the
address has changed, it switches to the new one without restarting the tunnel.

## IPv6 Fallback and Restore

Two per-tunnel settings:

- **Prefer IPv6**: Connects to the server over IPv6 when the network supports it, and falls back to
  IPv4 on its own if IPv6 isn't available or keeps failing.
- **Restore IPv6** (needs Prefer IPv6): While a tunnel is healthy on IPv4 and IPv6 becomes available,
  switches the connection back to IPv6 without dropping the tunnel.
