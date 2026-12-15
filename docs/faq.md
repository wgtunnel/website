---
sidebar_position: 100
---

# FAQ

This section addresses commonly asked questions about WG Tunnel.

## Does WG Tunnel sell VPN subscriptions?

No. WG Tunnel is a free, open-source VPN client and does not sell VPN servers, hosting, or
subscriptions. There are Telegram channels actively impersonating WG Tunnel to sell VPN
subscriptions. These are scams and are not affiliated with the project.

The only official community channels are [Telegram](https://t.me/wgtunnel) and
[Matrix](https://matrix.to/#/#wg-tunnel-space:matrix.org). No one from WG Tunnel will ever message
you first asking for payment.

## Is WG Tunnel supported on Android TV?

Yes, including Google TV. Amazon Fire TV isn't officially supported, but works when sideloaded. See
[Android TV](/docs/android/platform-notes#android-tv) for what's different there.

## What is the difference between WG Tunnel's app flavors?

See [App Flavors](/docs/android/platform-notes#app-flavors).

## Does WG Tunnel work with Android Auto?

Yes. Use [split tunneling](/docs/split-tunneling) to have Android Auto bypass the tunnel.

## Why does WG Tunnel require location permissions for auto-tunneling?

Android and macOS treat the Wi-Fi name (SSID) as location data, so reading it for Wi-Fi rules needs
location permission. WG Tunnel never tracks your location. On Android, other
[Wi-Fi detection methods](/docs/auto-tunneling#wi-fi-detection-method-android-only), like Shizuku,
avoid it.

## How do I exclude my local network from the tunnel to access local services and devices?

Add [DisallowedIPs](/docs/tunnels#disallowedips) to the peer with the ranges to keep out, like
`DisallowedIPs = 192.168.1.0/24` for a typical home network. WG Tunnel works out the `AllowedIPs` that
cover everything else, so there's no need for an AllowedIPs calculator. It works on every platform,
and exported configs still work in other WireGuard apps.

On Android, the [Exclude LAN Networks](/docs/tunnels#exclude-lan-networks) action in the tunnel editor
is a shortcut that keeps every private address range out, by setting `AllowedIPs` to all public
ranges.

## Can I switch tunnels based on which app is open?

This is technically possible via automation apps like [Tasker](https://tasker.joaoapps.com/), but it is not yet built into WG Tunnel. It is planned for future versions.

## Does WG Tunnel support desktop?

Yes, WG Tunnel ships a native desktop client for Windows, macOS (Apple Silicon), and Linux, sharing the
same tunnel engine as the Android app. See the [Download](/download) page for install options, and
[Platform Notes](/docs/desktop/platform-notes) for what differs on each platform.

## Why does the desktop background service keep running when the app is closed and I'm not using it?

The background service (the daemon) is what runs your tunnels, the kill switch, and auto-tunneling,
so it keeps watching even with the app closed and no tunnel on. See
[Why the Daemon Always Runs](/docs/security-design#why-the-daemon-always-runs) for why, and how to
stop it while you're not using WG Tunnel.

## Does WG Tunnel support Wayland?

Yes. The desktop app natively supports Wayland on Linux, with automatic fallback to X11 for window
managers or compositors that don't support Wayland yet. See [Linux](/docs/desktop/platform-notes#linux)
for other Linux requirements.

## Does WG Tunnel ship as a Snap, Flatpak, or AppImage?

No, and there's no plan to. WG Tunnel's daemon runs as a system service to manage routes, the firewall,
and boot-time protection, and Snap and Flatpak sandboxes aren't built for installing and updating a
system service alongside the app. See the [Download](/download) page for the supported packages.

## Is kernel mode support planned for Android or desktop?

Not currently. Android had a root-based kernel mode before 5.0.0, but it was removed when the app moved
to a fully userspace engine, and desktop has been userspace-only from the start. Kernel mode doesn't fit
features like the kill switch, seamless recovery, and deferred endpoint bootstrapping, and the official WireGuard
Android app already offers a good kernel mode. It isn't ruled out for good, but it isn't on the
roadmap.

## Will WG Tunnel support MASQUE?

No, it isn't planned. MASQUE is a separate protocol that tunnels traffic over HTTP/3 (QUIC), and it
isn't related to WireGuard. WG Tunnel is a client for WireGuard and protocols built on it, like
AmneziaWG, so supporting MASQUE would mean building a second VPN client into the app.

Some services, like Cloudflare WARP, can use either MASQUE or WireGuard. Their WireGuard configs work
in WG Tunnel.
