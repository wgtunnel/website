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

Yes. Some features that rely on things Android TV doesn't have are hidden there. Amazon Fire TV isn't
officially supported, but the app works when sideloaded.

## What is the difference between WG Tunnel's app flavors?

WG Tunnel is a fully Free and Open Source Software (FOSS) app across all flavors, meaning users have the right to use, modify, and redistribute it, with the source code publicly available. Unlike some open source apps, none of the flavors include trackers or closed-source dependencies. The main differences lie in distribution channels, enabled features like in-app donation links, and the in-app updater (which allows for easy updates directly within the app).

Comparison of the three flavors:

| Flavor         | Distribution Channels              | In-App Donation Links | In-App Updater              | Notes                                                                                                         |
|----------------|------------------------------------|-----------------------|-----------------------------|-----------------------------------------------------------------------------------------------------------------|
| **Google**     | Google Play Store                  | Disabled              | Disabled                    | Required by Google's policies to remove donation links and self-updating mechanisms. Still fully FOSS.        |
| **F-Droid**    | F-Droid Repositories               | Enabled               | Disabled                    | Optimized for open-source ecosystems; updater disabled to comply with F-Droid's build and distribution rules. |
| **Standalone** | Nightly builds and GitHub releases | Enabled               | Enabled (on support screen) | Full-featured version for direct downloads; ideal for users wanting the most flexibility.                     |

## Does WG Tunnel work with Android Auto?

Yes, WG Tunnel is compatible with Android Auto by leveraging the [split tunneling](/docs/split-tunneling) feature.

To enable compatibility, use [split tunneling](/docs/split-tunneling) to exclude the Android Auto app package from the tunnel.

## Why does WG Tunnel require location permissions for auto-tunneling?

Android classifies Wi-Fi SSIDs as precise location information. For WG Tunnel to read the Wi-Fi name (SSID) for auto-tunneling, it requires location permission and location services enabled.

To circumvent this, WG Tunnel supports alternative [Wi-Fi detection methods](/docs/auto-tunneling#wi-fi-detection-method-android-only) like [Shizuku](https://shizuku.rikka.app/).

macOS has the same rule: WG Tunnel needs Location Services permission to read the Wi-Fi name. WG
Tunnel never tracks your location.

## How do I exclude my local network from the tunnel to access local services and devices?

On Android, when editing a tunnel’s configuration, you can use the [Exclude LAN Networks](/docs/tunnels#exclude-lan-networks) action for each peer. This automatically excludes all private IP address blocks from the tunnel by adding only public IP address blocks to the `AllowedIPs` configuration.

On any platform, you can also add [DisallowedIPs](/docs/tunnels#disallowedips) to the peer, like
`DisallowedIPs = 192.168.1.0/24`, to keep just those ranges out.

> **Tip**: For more precise IP exclusions, use the [AllowedIPs Calculator](https://www.procustodibus.com/blog/2021/03/wireguard-allowedips-calculator/) to generate a custom `AllowedIPs` list.

## Can I switch tunnels based on which app is open?

This is technically possible via automation apps like [Tasker](https://tasker.joaoapps.com/), but it is not yet built into WG Tunnel. It is planned for future versions.

## Does WG Tunnel support desktop?

Yes, WG Tunnel ships a native desktop client for Windows, macOS (Apple Silicon), and Linux, sharing the
same tunnel engine as the Android app. See the [Download](/download) page for install options, and
[Platform Notes](/docs/desktop/platform-notes) for what differs on each platform.

## Does WG Tunnel support Wayland?

Yes. The desktop app natively supports Wayland on Linux, with automatic fallback to X11 for window
managers or compositors that don't support Wayland yet.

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
