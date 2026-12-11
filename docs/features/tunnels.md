---
sidebar_position: 1
slug: /tunnels
---

# Tunnels

WG Tunnel manages tunnels the same way on Android and desktop, since both share the same tunnel
engine. This page covers adding, organizing, and configuring tunnels.

## WireGuard and AmneziaWG

WG Tunnel has a single tunnel engine, built on AmneziaWG, that's fully backward compatible with
standard WireGuard configs. If a tunnel's config has no Amnezia parameters set, it behaves exactly like
standard WireGuard. Add any Amnezia parameter to that same config, and it enables Amnezia's DPI
resistance for that tunnel. See [AmneziaWG](/docs/amneziawg).

The **default tunnel** is the one used for quick connections, start on boot, and as the fallback in
[auto-tunneling](/docs/auto-tunneling). Only one tunnel can be the default at a time.

## Import and Export

Add tunnels from the **+** button, or from **Add tunnel** while the list is empty:

- **File or zip**: one or more `.conf` files, or a `.zip` of them.
- **Clipboard**: paste a config's text.
- **URL** <Android />: download a `.conf` file from an `https://` link.
- **QR code** <Android />: scan a config's QR code.
- **Create from scratch**: fill in the config editor yourself.

To export, select tunnels (or a whole group) and export them as a zip.

<Android /> A tunnel's config can also be shown as a QR code to import on another device.

## Tunnel List

- **Groups**: select tunnels and choose **Move to group** to organize them. A group can be exported
  as a whole.
- **Rename**: on desktop, right click a tunnel or press F2, or click the title in its settings.
- **Tunnel details**: choose what's shown under a running tunnel, like uptime, endpoint, transfer
  stats, and recovery attempts, under **Appearance**.
- **Ping servers** <Android />: check which of your servers respond, from the tunnel list's menu.

### Status Indicator

Each tunnel shows a colored status indicator:

- **Green**: Connected, with a healthy handshake.
- **Yellow**: Starting, resolving the server address, or otherwise not fully connected yet.
- **Red**: Handshake failures.
- **Gray**: Off or bouncing the tunnel.

The status comes straight from the tunnel engine's handshake and endpoint resolution state, not from
pinging the server.

## Configuration

Tunnels use standard WireGuard `.conf` files, plus a few WG Tunnel extensions. The config editor covers
every field. A full example:

```ini
# Name = Home
[Interface]
PrivateKey = aB3nM9kL2wQ5xP7vJ1rT8yU4zC6mD0hF9eI3oR6tY8u=
Address = 10.14.0.2/32, fd00:14::2/128
DNS = 10.14.0.1
MTU = 1280
# AmneziaWG 1.x and 2.0 (optional, see the AmneziaWG page)
Jc = 6
Jmin = 10
Jmax = 50
S1 = 52
S2 = 105
S3 = 20
S4 = 23
H1 = 1020325451-1061962126
H2 = 1342436542-1373950221
H3 = 1590429123-1627218014
H4 = 1890438391-1953221093
I1 = <b 0xf6ab3267fa><r 20><t>
# AmneziaWG 3.x (optional)
HeaderProtectionKey = qQ5mT2xV8nB4kL7wR1yC9zF3hJ6pD0sG2eU5iO8aN4c=
ContentPaddingAddition = 0-32
RandomTrailers = true
DisableCookies = true
RekeyAfterTime = 110-130
RekeyTimeout = 4-6
RejectAfterTime = 170-190
KeepaliveTimeout = 9-11
MaxHandshakeAttempts = 16-20
# Android only (optional): IncludedApplications OR ExcludedApplications, not both
# IncludedApplications = org.mozilla.firefox, org.telegram.messenger
ExcludedApplications = com.google.android.projection.gearhead, com.google.android.apps.chromecast.app
# Rooted Android or desktop only (optional)
PostUp = echo "Tunnel up" >> /tmp/wg.log

[Peer]
PublicKey = fE4xN3zK9pL8mWqT2rYvJ5uX6cD1bA0hG7iZkQ9oP2w=
PresharedKey = kX9mP2rT5yU7zC0hF3eI6oQ8vJ1nM4kL2wB9xD6tA3u=
Endpoint = my-server.com:51820
AllowedIPs = 0.0.0.0/0, ::/0
DisallowedIPs = 192.168.0.0/16
PersistentKeepalive = 25-40
```

A few things to know:

- **Name**: a `# Name = …` comment on the first line names the tunnel when you import it, and wins
  over the file name.
- **Repeated lines**: `Address`, `DNS`, and `AllowedIPs` can be split over several lines and are
  combined. `PreUp`, `PostUp`, `PreDown`, and `PostDown` can repeat, and each line runs in order. For
  any other key, the last line wins.
- **Comments**: lines starting with `#` or `;` are comments, and anything after `#` or `;` on a line
  is ignored.
- **`PersistentKeepalive`** takes seconds, or a range like `25-40`. With a range, a new random interval
  is picked each time, so the keepalives don't arrive at a fixed rhythm that DPI could fingerprint.
  Other WireGuard apps only accept a single number, so use one if you'll share the config.
- **`Endpoint` port 0** is allowed, for [IP4P](/docs/dns#ip4p-endpoints) servers.
- **MTU** must be between 576 and 9000. Leave it out and WG Tunnel picks one, like the official
  WireGuard apps: 1280 on Android. On desktop it's your network's MTU minus 80, between 576 and 1420
  (at least 1280 for a tunnel with an IPv6 address), and follows the network as it changes.
  [Multihop](/docs/multihop) limits the entry to what the network carries when it starts, and
  shrinks the exit to fit.
  The automatic MTU assumes your own network is the narrowest point on the way to the server. If
  large downloads stall or some sites won't load, a link further along is probably smaller (common with
  PPPoE or some mobile networks). Set a lower MTU, like 1380, or 1280, which works almost
  everywhere.
- **Ignored keys**: `FwMark`, `Table`, and `SaveConfig` are accepted for compatibility with
  `wg-quick` configs, but have no effect.
- **Split tunneling**: set either `IncludedApplications` (only these apps use the tunnel) or
  `ExcludedApplications` (these apps bypass it), never both, since Android doesn't allow a VPN to have
  both. Desktop ignores them. See [Split Tunneling](/docs/split-tunneling#config-fields).

The AmneziaWG values above are only an example of the syntax. Values marked server-side in AmneziaWG's
docs must match your server, and `HeaderProtectionKey` needs `S1` to `S4` each set to 12 or more. See
[AmneziaWG](/docs/amneziawg) for what each key does.

### DisallowedIPs

`DisallowedIPs` under `[Peer]` keeps ranges out of the tunnel, without having to work out the
`AllowedIPs` that cover everything else. WG Tunnel subtracts them from `AllowedIPs` for you. On Android it's
a field in the Peer section of the editor; on desktop, add the line to the config.

<Desktop /> A full tunnel with `DisallowedIPs` is still treated as a full tunnel, so its leak protection
stays on and only the disallowed ranges are let through.

`DisallowedIPs` can't remove everything in `AllowedIPs`. The config is rejected instead, since an empty
`AllowedIPs` would mean the whole internet.

#### In exported configs

Other WireGuard apps don't know `DisallowedIPs`, so when you export a tunnel that uses it, WG Tunnel
writes the calculated `AllowedIPs` and keeps your original two lines as `# WGTunnel` comments. The peer
from the example above, with a fixed `PersistentKeepalive = 25`, exports as:

```ini
# WGTunnel AllowedIPs = 0.0.0.0/0, ::/0
# WGTunnel DisallowedIPs = 192.168.0.0/16

[Peer]
PublicKey = fE4xN3zK9pL8mWqT2rYvJ5uX6cD1bA0hG7iZkQ9oP2w=
Endpoint = my-server.com:51820
AllowedIPs = 0.0.0.0/1, 128.0.0.0/2, 192.0.0.0/9, 192.128.0.0/11, 192.160.0.0/13, 192.169.0.0/16, 192.170.0.0/15, 192.172.0.0/14, 192.176.0.0/12, 192.192.0.0/10, 193.0.0.0/8, 194.0.0.0/7, 196.0.0.0/6, 200.0.0.0/5, 208.0.0.0/4, 224.0.0.0/3, ::/0
PresharedKey = kX9mP2rT5yU7zC0hF3eI6oQ8vJ1nM4kL2wB9xD6tA3u=
PersistentKeepalive = 25-40
```

Any WireGuard app can use that file. When you import it back into WG Tunnel, the `# WGTunnel` lines
turn back into `AllowedIPs` and `DisallowedIPs`, as long as they still produce the same ranges. If the
`AllowedIPs` were edited in another app, that edit is kept instead.

### Exclude LAN Networks <Android /> {/* #exclude-lan-networks */}

In the Peer section's menu, **Exclude LAN Networks** sets `AllowedIPs` to every public address range,
leaving private ranges (like `192.168.0.0/16` and `10.0.0.0/8`) outside the tunnel so local devices
stay reachable. For other ranges, use [DisallowedIPs](#disallowedips).

### Amnezia Quick Actions

For the Interface section's quick actions (Amnezia Compatibility and Mimic protocols), see
[AmneziaWG](/docs/amneziawg#quick-actions).

### Rotate Keys

**Rotate keys** generates a new key pair for a tunnel, after asking you to confirm. Add the new public
key to your server, since the old key stops working for this tunnel. The public key is always shown in
the tunnel editor, under the private key on Android and below the config on desktop, with a copy
button. Nothing changes until you save.

### Live Configuration

While a tunnel is running, **Live configuration** shows the config the engine is actually using,
including values applied by [Apply to all tunnels](#apply-to-all-tunnels) and the resolved endpoint.
For a [multihop](/docs/multihop) tunnel, it shows both the exit and entry tunnels.

## Pre-Up and Post-Down Scripts

`PreUp`, `PostUp`, `PreDown`, and `PostDown` in a tunnel's config run commands before or after it
starts and stops, for things like logging or custom routing rules.

<PlatformSplit>
<Android>

Scripts need a rooted device, since they run in a root shell. They work in every
[app mode](/docs/app-modes).

</Android>
<Desktop>

No extra setup. The daemon already runs as a system service, so scripts run with the privileges it
has.

</Desktop>
</PlatformSplit>

## Apply to All Tunnels

These settings use one set of values for every tunnel, instead of editing each config:

- **Amnezia for all tunnels** (under **Advanced**): every [AmneziaWG](/docs/amneziawg) key.
- **DNS servers for all tunnels** (under **DNS settings**): the `DNS` line.
- **App split tunneling for all tunnels** <Android /> (under **Advanced**): the
  [split tunneling](/docs/split-tunneling) app lists.

:::note
While one is on, it **replaces** those values in every tunnel's config, including values a tunnel sets
itself, and a value left empty in the global setting is empty for every tunnel. Each tunnel's own
values stay saved, unused, and come back when you turn the setting off.
[Live configuration](#live-configuration) shows the values a running tunnel actually uses.
:::
