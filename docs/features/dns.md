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

### How Lookups Work

With **System DNS**:

- <Android /> The lookup uses Android's resolver on your active network, not
  the VPN. Android's Private DNS applies to it, if it's on.
- <Desktop /> WG Tunnel sends a plain DNS query itself, straight to your network's DNS servers, so
  your `hosts` file and the system's DNS cache aren't used. See below for how it picks the servers.

#### Which Servers System DNS Uses <Desktop /> {/* #desktop-system-dns-servers */}

The servers come from your current connection, the one your default route uses. VPN and tunnel
interfaces, WG Tunnel's own included, are always skipped. WG Tunnel takes the first source in this list
that has any servers:

- <Linux /> Linux setups vary the most, so several sources are checked:
  1. **systemd-resolved**, the servers it has for that connection.
  2. **NetworkManager**, the servers it has for that device.
  3. **systemd-resolved's global servers**, set with `DNS=` in `resolved.conf`, or its
     `FallbackDNS=` servers if there are none. This covers setups where DNS isn't set per
     connection.
  4. **`/etc/resolv.conf`**, skipping local stub addresses like `127.0.0.53`.
- <MacOS />
  1. The DNS servers your network handed out over DHCP for that connection.
  2. The servers macOS's DNS configuration has for that connection.
  3. macOS's default resolvers, skipping ones only used for specific domains.
- <Windows /> The DNS servers set on that network adapter.

If none of these has a server, the lookup fails and is retried, see
[Retrying](/docs/deferred-endpoint-bootstrapping#retrying).

With a **custom resolver** (DoH, DoT, or plain):

1. If the resolver is a hostname (like `https://cloudflare-dns.com/dns-query`), its own address is
   looked up first with System DNS, as above. If that lookup fails, the last addresses that worked
   are reused. TLS is still checked against the hostname, so a wrong address can't answer.
2. Your server's hostname is then sent to that resolver over DoH, DoT, or plain DNS.

### When Each Name Is Resolved

Everything is resolved before the tunnel itself starts. Until then, the tunnel's interface, routes,
and firewall rules are already in place and hold back the traffic it covers, and the tunnel only
starts once every name is resolved (see
[Deferred Endpoint Bootstrapping](/docs/deferred-endpoint-bootstrapping)). In order:

1. **Wait for a network.** Nothing is looked up until the device has a connection.
2. **Peer endpoints**: each `Endpoint` given as a hostname is looked up with your resolution method.
   With a custom resolver given as a hostname, the resolver's own address is looked up first (see
   [above](#how-lookups-work)). Endpoints given as IP addresses are used as-is.
3. **The Tunnel DNS resolver**: if [Tunnel DNS](#tunnel-dns) uses a resolver given as a hostname (a
   DoH URL or DoT hostname), it's looked up next, with the same resolution method. This happens
   outside the tunnel, since the tunnel isn't up yet. IPv6 addresses for it are only used if the
   tunnel has an IPv6 address. Resolvers given as IP addresses, and the **System DNS only** mode, skip
   this step.
4. **Retry what's missing.** Anything that didn't resolve is tried again, with a growing delay, until
   everything has an address. Then the tunnel starts.

Once the tunnel is up, Tunnel DNS queries are sent through the tunnel to the resolver's addresses
from step 3 (or straight to the resolver, if it was given as an IP address). Peer endpoints are looked
up again later only for [Dynamic DNS Recovery](/docs/tunnel-recovery#dynamic-dns-recovery), with the
same method.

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

- **Tunnel DNS mode**:
    - **Default**: Use the DNS servers from your tunnel config as-is, like other WireGuard clients.
    - **Encrypted DNS**: Send all tunnel DNS over DoH or DoT to a resolver you choose.
    - **Split DNS**: Send some domains to one resolver and everything else to another (see below).
    - **System DNS only**: Send all DNS to your local network's resolver instead of through the tunnel.
- **Protocol**: Plain, DoH, or DoT, depending on the mode.

A custom resolver can be an IP address, a hostname, or a DoH URL. For a DoH server that needs a login,
put the credentials in the URL, like `https://user:pass@dns.example.com/dns-query`.

### DNS Servers for All Tunnels

Uses one list of DNS servers for every tunnel. While it's on, that list is used in place of each
tunnel's `DNS` line when the tunnel runs, including servers a tunnel sets itself. Saved configs aren't
changed, so a tunnel's own servers come back when you turn it off. See [Apply to All Tunnels](/docs/tunnels#apply-to-all-tunnels).

### Domain Suffixes / Route Suffixes Via {/* #domain-suffixes--split-suffix-target */}

In Split DNS mode, **Domain Suffixes** lists the domains (like `internal.corp`) to treat differently, and
**Route suffixes via** decides where they go:

- **System DNS**: those domains use your system DNS, everything else uses tunnel DNS.
- **Tunnel DNS**: those domains use tunnel DNS, everything else uses your system DNS.

With **Tunnel DNS**, Plain protocol, and **Use tunnel DNS servers** on, the search domains in a tunnel's
`DNS` line (like `fritz.box` in `DNS = 192.168.178.1, fritz.box`) are added to the suffixes for that
tunnel, so names on the tunnel's network resolve without listing them yourself.

### How Tunnel DNS Is Answered (FakeDNS)

With any Tunnel DNS mode other than **Default**, and always in VPN mode with the
[kill switch](/docs/kill-switch#in-vpn-mode) on <Android />, WG Tunnel answers DNS itself instead of passing queries to the servers in your config:

1. Your device's DNS server is set to a placeholder address inside the tunnel, `198.18.0.2` (and
   `2001:db8::53` when the tunnel has IPv6). Nothing actually listens there.
2. DNS queries to that address are caught as they enter the tunnel, before they reach WireGuard.
3. WG Tunnel's built-in resolver answers them the way your mode is set up, whether that's plain DNS,
   DoH, or DoT to your resolver, split by domain, or to your local network.
4. The answer is written back as if the placeholder server had sent it.

```text
App asks 198.18.0.2 (UDP port 53)
      │
      ▼
Caught as it enters the tunnel
      │
      ▼
Built-in resolver (Encrypted DNS, Split DNS, or System DNS only)
      │
      ├── to your resolver, through the tunnel
      └── or to your local network (System DNS only, or split domains)
      │
      ▼
Answer returned to the app
```

Queries to your resolver are sent through the tunnel. If the tunnel's network isn't ready, they fail
rather than going out your regular connection.

With the kill switch on and Tunnel DNS mode **Default**, the built-in resolver sends plain DNS to the servers in your
tunnel's `DNS` line, so a tunnel there needs at least one DNS server.

The built-in resolver only answers regular DNS over UDP, not DNS over TCP. Normally, when an answer is
too big for one UDP packet, the app asks again over TCP. Since that wouldn't get an answer here, WG
Tunnel shrinks large answers to fit in one packet instead, dropping extra records but keeping the ones
the app asked for. In the rare case an answer still doesn't fit, that lookup fails.

### Transit DNS Requests {/* #transit-dns-policy */}

What happens to plain DNS requests sent to some other server, like from an app with a hardcoded DNS
server. It applies whenever FakeDNS is active:

- **Redirect** (default): answer them with your tunnel DNS instead.
- **Block**: drop them. This also drops DNS over TLS and DNS over QUIC, see
  [below](#encrypted-dns-from-apps).
- **Allow**: let them through the tunnel to the server they were sent to.

Details:

- In Split DNS mode, names matching your **Domain Suffixes** are always answered by WG Tunnel, whatever
  this policy says.
- For DNS over TCP (port 53), **Allow** lets it through, and **Redirect** and **Block** both drop it,
  since a TCP query can't be redirected.
- Queries to your own plain tunnel DNS servers are never touched.
- Only DNS that goes into the tunnel is checked. With a tunnel that doesn't cover all traffic, DNS to a
  server outside its `AllowedIPs` uses your regular connection and isn't affected.
- In Local proxy mode the policy is always **Redirect**, since only apps you point at the proxy use it.

### Encrypted DNS From Apps

DNS an app or browser encrypts itself can't be answered by WG Tunnel, so your Tunnel DNS mode doesn't
apply to it:

- **DNS over TLS (DoT)** and **DNS over QUIC (DoQ)** use port 853. With **Block**, they're dropped, so
  apps fall back to plain DNS or fail to resolve. With **Redirect** or **Allow**, they pass through.
  Your own DoT resolver in Encrypted DNS mode is never blocked.
- **DNS over HTTPS (DoH)**, like a browser's "secure DNS" setting, looks like any other HTTPS
  traffic. WG Tunnel doesn't inspect traffic to tell the two apart, so it can't redirect or block it,
  whatever the policy.
- **DNS on other ports** is treated like regular traffic.

Traffic that passes still follows your tunnel's routes. With a full tunnel it goes through the tunnel
to the resolver the app chose, so it isn't exposed on your local network, but that resolver answers
instead of yours.

:::tip

To make sure your browser uses your Tunnel DNS, turn off its own encrypted DNS:

- **Firefox**: Settings → Privacy & Security → DNS over HTTPS → **Off**.
- **Chrome, Edge, Brave, and other Chromium browsers**: Settings → Privacy and security → Security →
  **Use secure DNS** → off.
- **Other apps**: look for a "secure DNS", "DNS over HTTPS", or "private DNS" setting.

:::

On Android, Private DNS is the system's DoT. With **Block**, Private DNS in automatic mode falls back
to your Tunnel DNS, but with a Private DNS hostname set, lookups fail, see
[below](#android-private-dns-warning).

## Private DNS Warning <Android /> {/* #android-private-dns-warning */}

The DNS settings screen shows your system DNS, including Android's Private DNS setting, and warns you
if Private DNS is on while Tunnel DNS is active, since the two can conflict.
