---
sidebar_position: 3
slug: /android/work-profiles
---

# Work Profiles and Private Space

Android allows only one VPN at a time per user profile. A work profile and a private space are each
their own profile, so a copy of WG Tunnel installed in one runs its own VPN, separate from your
personal one. That lets you run two tunnels at once, or keep a profile's apps on a different tunnel.

The two tunnels run side by side, each for its own profile's apps. To send one tunnel through
another instead, see [Multihop](/docs/multihop).

## Work Profiles

Set up a work profile with an app like [Shelter](https://f-droid.org/en/packages/net.typeblog.shelter/),
then install WG Tunnel inside it. How the two profiles interact:

- **VPN only in your personal profile**: only personal apps use the tunnel. Work profile apps use your
  normal connection.
- **VPN only in the work profile**: only work profile apps use the tunnel. Personal apps use your
  normal connection.
- **VPN in both**: each profile's apps use that profile's tunnel.

Each profile's VPN, and its "Block connections without VPN" setting, only affect apps in that profile.
To protect apps in both profiles, install WG Tunnel in each profile and turn on a tunnel in both.

## Private Space

On Android 15 and later, install WG Tunnel inside your private space to give its apps their own
tunnel. Locking the private space pauses its apps, including that copy of WG Tunnel.
