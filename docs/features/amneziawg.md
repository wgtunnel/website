---
sidebar_position: 2
slug: /amneziawg
---

# AmneziaWG

[AmneziaWG](https://docs.amnezia.org/documentation/amnezia-wg/) is a version of WireGuard built to
resist censorship and deep packet inspection (DPI). WG Tunnel currently supports AmneziaWG 3.1 and will continue
to support new versions as they are released.

There's no separate mode to turn on. WG Tunnel's engine is built on AmneziaWG and is fully compatible
with standard WireGuard. With no Amnezia parameters, a tunnel behaves exactly like standard WireGuard.
Add Amnezia parameters to the `[Interface]` section of its config to turn obfuscation on.

:::note
Some Amnezia parameters need an AmneziaWG server set to the same values. Others work with any server,
including standard vanilla WireGuard servers:

- **Client-side** parameters only change what your device sends or how its timers run, so the server
  doesn't need them. This includes junk packets (`Jc`, `Jmin`, `Jmax`), signature packets (`I1` to
  `I5`), and the AmneziaWG 3 timings.
- **Server-side** parameters change the packets both sides read, so they must match your server
  exactly and need an AmneziaWG server. This includes the paddings (`S1` to `S4`), headers (`H1` to
  `H4`), `HeaderProtectionKey`, and `RandomTrailers`.

[Amnezia Compatibility](#quick-actions) works with a standard WireGuard server because it sets the
server-side values to the ones standard WireGuard already uses. For how AmneziaWG labels each
parameter, see
[client-side and server-side](https://github.com/amnezia-vpn/amneziawg-go#data-types-and-definitions)
in its README.
:::

## Quick Actions

Good values vary by server and network. For a tested starting point, use these actions while editing
a tunnel. On Android they're in the Interface section's menu, and on desktop in the editor's top bar.

- **Enable Amnezia Compatibility**: Fills in junk-packet values that still work against a standard WireGuard server (Jc=6, Jmin=10, Jmax=50, S1-S4=0, H1-H4=1-4). This gives basic DPI protection against filters that fingerprint the WireGuard handshake. Choose **Remove Amnezia Compatibility** to undo it.
- **Mimic protocols**: Sets the I1 and I2 packets so the start of each connection looks like QUIC, DNS, SIP, or STUN traffic. Also works with standard WireGuard servers.

## Parameters

AmneziaWG's own documentation is the reference for every parameter, including what it does, its
allowed values, and which AmneziaWG version added it. See the
[Configuration section of the amneziawg-go README](https://github.com/amnezia-vpn/amneziawg-go#configuration),
which WG Tunnel's engine follows.

A few things specific to WG Tunnel:

- **Validation**: WG Tunnel checks Amnezia values when you save a config, and tells you which key is
  wrong. Write key names exactly as AmneziaWG does (`Jc`, not `jc`).
- **Older configs**: AmneziaWG 1.5 allowed `I1` to `I5` on their own, but from 2.0 they also need
  junk packet, padding, and header values. If a config has any of `I1` to `I5` without them, WG Tunnel
  uses the [Amnezia Compatibility](#quick-actions) values when the tunnel starts, without changing
  your config.
- **Same values everywhere**: [Amnezia for all tunnels](/docs/tunnels#apply-to-all-tunnels) applies one
  set of Amnezia values to every tunnel. While it's on, those values are used in place of each
  tunnel's Amnezia keys when the tunnel runs, including ones the tunnel sets itself. Saved configs
  aren't changed, so a tunnel's own values come back when you turn it off.
