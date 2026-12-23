---
sidebar_position: 5
slug: /split-tunneling
---

# Split Tunneling

<Android /> Choose which apps use the tunnel. In a tunnel's settings, **Split mode** has three options,
and a tunnel uses only one of them at a time:

| In the app | In the config | What happens |
|---|---|---|
| **Tunnel all** | Neither key | Every app uses the tunnel. |
| **Tunnel** | `IncludedApplications` | Only the apps you select use the tunnel. Everything else uses your normal connection. |
| **Bypass** | `ExcludedApplications` | The apps you select skip the tunnel. Everything else uses it. |

You can't tunnel some apps and bypass others in the same tunnel, since Android only lets a VPN have
one list or the other. In the app you pick apps by name, and the config saves their package names
(like `org.mozilla.firefox`) under the config keys. Other WireGuard apps that support the keys can use the
same config.

**Bypass** is the usual fix for apps that don't work over a VPN, such as Android Auto, Chromecast, or
RCS messaging. Apps that connect to devices on your local network, like LocalSend or KDE Connect, can
be bypassed too, or use [Exclude LAN Networks](/docs/tunnels#exclude-lan-networks) to keep local
traffic out of the tunnel for every app.

:::note
On LineageOS and some other custom ROMs, push notifications can stop arriving while a tunnel that only
routes some addresses is running. Bypassing **Google Play services** (`com.google.android.gms`) fixes it.
It's a system app, so turn on **Show system apps** in the menu to find it.
:::

Desktop doesn't have per-app split tunneling yet. To keep certain destinations out of the tunnel on
any platform, use [DisallowedIPs](/docs/tunnels#disallowedips) instead.

## Strict Split Tunneling

Android lets any app deliberately send traffic over the VPN network, even an app you excluded. Some
apps use this to learn your server's IP address. **Strict split tunneling** (under **Advanced**
settings) drops tunnel traffic from apps that aren't allowed to use it, so they can't.

It doesn't hide that a VPN is running. Android tells every app when a VPN is active, and any app can
still see that, excluded or not.
It's only available in VPN mode, on Android 10 and later, and only matters when split tunneling leaves
some apps out.

It's worth turning on for privacy anywhere. With it on, an app you've left out of the tunnel, or a
tracker inside it, can't find out which server you connect to. It matters most where VPNs are
restricted, like Russia, where a server address an app learns can be reported and blocked. On devices with a Russian SIM card, WG Tunnel turns it on
automatically when a tunnel leaves apps out (unless Private DNS is set to a hostname, see below), and
with a Russian language setting it suggests it.

Limitations while it's on:

- **Ping through the tunnel doesn't work.** Android can only tell which app owns TCP and UDP traffic,
  so everything else, like ping, is dropped.
- **Traffic whose app can't be identified is dropped**, such as some IPv6 packets with extension
  headers or fragments, and a one-off UDP packet from an app that closes its connection right away.
- **Android's Private DNS breaks** if it's set to a hostname (**Private DNS provider hostname**).
  Android sends those lookups itself rather than on behalf of an app, so strict split tunneling drops
  them and websites stop loading. Set Private DNS to **Off** or **Automatic**, and use WG Tunnel's
  [encrypted DNS](/docs/dns#tunnel-dns) if you want encrypted lookups.
- **New connections can start a little slower**, since each one waits while Android looks up which
  app it belongs to.

Apps you allow in the tunnel work normally otherwise. Running tunnels reconnect to apply the change.

## Apply to Every Tunnel

**App split tunneling for all tunnels** (under **Advanced** settings) uses one included or excluded
app list for every tunnel. While it's on, that list is used in place of each tunnel's own lists when
the tunnel runs, even if the global list is empty. Saved configs aren't changed, so a tunnel's own
lists come back when you turn it off.

## Multihop

In [multihop](/docs/multihop#split-tunneling), the exit tunnel's list applies, and apps the entry
tunnel bypasses bypass the exit too.

## Config Fields

The app lists are stored in the tunnel's config, under `[Interface]`, as comma-separated package names.
That way they survive export and import, and you can set them by hand:

```ini
[Interface]
PrivateKey = ...
Address = 10.14.0.2/32
# Tunnel mode: only these apps use the tunnel
IncludedApplications = org.mozilla.firefox, org.telegram.messenger
```

```ini
[Interface]
PrivateKey = ...
Address = 10.14.0.2/32
# Bypass mode: Android Auto, Chromecast, and RCS messaging skip the tunnel
ExcludedApplications = com.google.android.projection.gearhead, com.google.android.apps.chromecast.app, com.google.android.apps.messaging
```

- Use only one key, matching the tunnel's split mode (see the table above).
- Put each list on a single line. If the key appears twice, only the last line is used.
- An app's package name is in its Play Store URL, after `id=`.
- Desktop ignores both keys.
