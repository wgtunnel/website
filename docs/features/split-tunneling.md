---
sidebar_position: 5
slug: /split-tunneling
---

# Split Tunneling

Choose which apps use the tunnel. In a tunnel's settings, **Split mode** has three options, and a
tunnel uses only one of them at a time:

| In the app | What happens |
|---|---|
| **Tunnel all** | Every app uses the tunnel. |
| **Tunnel** | Only the apps you select use the tunnel. Everything else uses your normal connection. |
| **Bypass** | The apps you select skip the tunnel. Everything else uses it. |

You can't tunnel some apps and bypass others in the same tunnel. Split tunneling only applies in VPN
mode. In [Local proxy](/docs/app-modes#proxy) mode, only apps connected to the proxy use the
tunnel. Your app lists are saved and apply again when you switch back to VPN mode.

## Android

In the app you pick apps by name, and the config saves their package names (like
`org.mozilla.firefox`) under `IncludedApplications` for **Tunnel** or `ExcludedApplications` for
**Bypass** (see [Config Fields](#config-fields)). Android only lets a VPN have one list or the other.
Other WireGuard apps that support the keys can use the same config.

**Bypass** is the usual fix for apps that don't work over a VPN, such as Android Auto, Chromecast, or
RCS messaging. Apps that connect to devices on your local network, like LocalSend or KDE Connect, can
be bypassed too, or use [Exclude LAN Networks](/docs/tunnels#exclude-lan-networks) to keep local
traffic out of the tunnel for every app.

:::note
On LineageOS and some other custom ROMs, push notifications can stop arriving while a tunnel that only
routes some addresses is running. Bypassing **Google Play services** (`com.google.android.gms`) fixes it.
It's a system app, so turn on **Show system apps** in the menu, or search for it by name. Search
always includes system apps.
:::

To move an app list between tunnels or devices, use **Copy app list** and **Paste app list** in the
menu. Pasting accepts package names separated by commas, spaces, or new lines, and skips apps that
aren't installed on this device.

## Desktop

Open a tunnel's settings and choose **Split tunneling**. Pick apps from the list of installed apps, or
choose **Add a program** for one that isn't listed, like a portable app you run without installing.
Saving applies right away, even while the tunnel is running, and apps that move into or out of the
tunnel reconnect.

An app is matched by its program, so it keeps its rule when it restarts:

- <Windows /> The program file or its folder. Microsoft Store apps are matched by their package, so
  they keep their rule across updates.
- <MacOS /> The app (its `.app` bundle).
- <Linux /> The program file or its folder, a desktop entry, a Flatpak, or a snap.

Traffic that can't be matched to an app always uses the tunnel, whatever the split mode.

An app that bypasses the tunnel can't send traffic into it either, so desktop doesn't need
[strict split tunneling](#strict-split-tunneling).

Programs an app starts, like its helper processes or a script run from a terminal you've listed,
follow the same rule. Adding a program that runs other programs, like a shell or `python`, matches
everything it runs, so the app asks you to confirm first.

The app lists are saved in WG Tunnel, not in the tunnel's config, so they aren't part of exported
configs. [Backups](/docs/security-and-backup#backup-and-restore) include them. Since a program's
path is different on each operating system, restoring a backup from another operating system removes
its app lists, and every app uses the tunnel until you set them again.

With the [kill switch](/docs/kill-switch#desktop) on, apps that bypass the tunnel are blocked, since
nothing may leave outside the tunnel. The one exception is your local network, when **Allow LAN
traffic** is on and the tunnel's config keeps local ranges out of the tunnel (see
[Exclude LAN](/docs/tunnels#exclude-lan-networks)).

### Blocked Apps

**Blocked apps** (under **Advanced** settings) can't connect to anything while a VPN tunnel is up,
in or outside the tunnel. The list applies to every tunnel, whatever its split mode. It doesn't
cover addresses the config keeps out of the tunnel, like [DisallowedIPs](/docs/tunnels#disallowedips)
or excluded local networks, since that traffic never reaches WG Tunnel.

### Limitations

- **DNS follows the tunnel, not the app.** Apps look up names through your system's resolver, so with
  DNS set in the tunnel, every lookup goes through the tunnel, even for apps that bypass it.
- **Ping always uses the tunnel.** Only TCP and UDP traffic can be matched to an app, so ping and
  other traffic always go through the tunnel and are never blocked.
- **Virtual machines and containers** that share your connection through NAT aren't matched to an
  app, so their traffic uses the tunnel.
- <Windows /> **Built-in Windows services** like Windows Update run inside the shared `svchost.exe`
  program, so they can't be split one by one.
- <Windows /> **A blocked app's UDP traffic** times out instead of failing right away.

## Strict Split Tunneling <Android /> {/* #strict-split-tunneling */}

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

**App split tunneling for all tunnels** on Android, or **Split tunneling for all tunnels** on desktop
(under **Advanced** settings), uses one split mode and app list for every tunnel. While it's on, that
list is used in place of each tunnel's own when the tunnel runs, even if the global list is empty.
Each tunnel's own list is kept, and comes back when you turn it off.

## Multihop

<Android /> In [multihop](/docs/multihop#split-tunneling), the exit tunnel's list applies, and apps
the entry tunnel bypasses bypass the exit too.

<Desktop /> In multihop, only the exit tunnel's list applies.

## Config Fields <Android /> {/* #config-fields */}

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
- Desktop ignores both keys and keeps its app lists in the app instead.
