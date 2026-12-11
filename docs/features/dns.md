---
sidebar_position: 8
slug: /dns
---

# Split & Encrypted DNS

DNS settings cover two separate things. One is how WG Tunnel looks up your server's address, and the
other is how DNS works for traffic going through the tunnel.

## Peer Resolution

**Resolution method** decides how your server's hostname (like `my-server.com`) is looked up, with
either system DNS or DoH/DoT to a resolver you choose. It's used when a tunnel starts and whenever the server is
looked up again, such as by [Dynamic DNS Recovery](/docs/tunnel-recovery#dynamic-dns-recovery). It
doesn't affect DNS for your traffic.

These lookups bypass the tunnel and the kill switch, so they still work while the tunnel is down or
blocked.

### IP4P Endpoints

There's no setting for this, it's automatic. IP4P packs a public IPv4 address and port into an IPv6
address of the form `2001::<port>:<ipv4>`, so a single DNS record can publish both. Tools like
[natmap](https://github.com/heiher/natmap) use it to make a home server behind CGNAT reachable, even
as its public address and port change.

When a peer's hostname resolves to an IP4P address, WG Tunnel decodes it and connects to the real IPv4
address and port, ignoring the port in your config. This happens on every lookup, including
[Dynamic DNS Recovery](/docs/tunnel-recovery#dynamic-dns-recovery), so the tunnel follows the server
when its address changes. See [Self-Hosting Behind CGNAT with IP4P](/docs/guides/ip4p-self-hosting)
for a full setup.

## Tunnel DNS

- **Tunnel DNS Mode**:
    - **Off**: Use the DNS servers from your tunnel config as-is.
    - **Encrypted**: Send all tunnel DNS over DoH or DoT to a resolver you choose.
    - **Split**: Send some domains to one resolver and everything else to another (see below).
    - **All Local**: Send all DNS to your local network's resolver instead of through the tunnel.
- **Protocol**: Plain, DoH, or DoT, depending on the mode.

A custom resolver can be an IP address, a hostname, or a DoH URL. For a DoH server that needs a login,
put the credentials in the URL, like `https://user:pass@dns.example.com/dns-query`.

### DNS Servers for All Tunnels

Uses one list of DNS servers for every tunnel. While it's on, it replaces the `DNS` line in each
tunnel's config, including servers a tunnel sets itself. A tunnel's own servers come back when you
turn it off. See [Apply to All Tunnels](/docs/tunnels#apply-to-all-tunnels).

### Domain Suffixes / Split Suffix Target

In Split mode, **Domain Suffixes** lists the domains (like `internal.corp`) to treat differently, and
**Split Suffix Target** decides where they go:

- **System DNS**: those domains use your system DNS, everything else uses tunnel DNS.
- **Tunnel DNS**: those domains use tunnel DNS, everything else uses your system DNS.

With **Tunnel DNS**, Plain protocol, and **Use tunnel DNS servers** on, the search domains in a tunnel's
`DNS` line (like `fritz.box` in `DNS = 192.168.178.1, fritz.box`) are added to the suffixes for that
tunnel, so names on the tunnel's network resolve without listing them yourself.

### Transit DNS Policy

What happens to plain DNS requests sent to some other server, like from an app with a hardcoded DNS
server:

- **Redirect** (default): answer them with your tunnel DNS instead.
- **Block**: drop them.
- **Allow**: let them through to the server they were sent to.

## Private DNS Warning <Android /> {/* #android-private-dns-warning */}

The DNS settings screen shows your system DNS, including Android's Private DNS setting, and warns you
if Private DNS is on while Tunnel DNS is active, since the two can conflict.
