---
sidebar_position: 12
slug: /startup-and-quick-access
---

# Startup and Quick Access

How WG Tunnel comes back after a restart, and the ways to control it without opening the app.

## Android

### Start on Boot

There are two **Start on boot** settings:

- In **Android Integrations**, it starts your
  [default tunnel](/docs/tunnels#wireguard-and-amneziawg) when the device boots.
- On the **Auto-tunneling** screen, it starts auto-tunneling on boot if it was on. This takes
  priority, and auto-tunneling decides which tunnel to use.

### Always-On VPN

**Allow Always-On VPN** lets Android itself start WG Tunnel, once you've set WG Tunnel as the
Always-on VPN in Android's VPN settings. It starts auto-tunneling if that's on, and your default
tunnel otherwise. With that set, Start on boot isn't needed.
**Native kill switch** opens those same Android VPN settings, where "Block connections without VPN"
lives. For WG Tunnel's own kill switch, see [Lockdown](/docs/kill-switch#android-lockdown).

### Home Screen Widget

Connect and disconnect tunnels from your home screen. Resize the widget to show your full tunnel list.

### Quick Settings Tiles

Two tiles for the notification shade:

- **Tunnel control**: turns the active tunnel off, or your last used tunnel (or the default) on.
- **Auto-tunnel**: starts or stops auto-tunneling.

### App Shortcuts

Long-press the app icon for **VPN on**, **VPN off**, **Start auto-tunnel**, and **Stop auto-tunnel**.
Turn them on with **App shortcuts** in **Android Integrations**.

If [app lock](/docs/security-and-backup#app-lock) is on, the widget, tiles, and shortcuts ask for your
PIN first.

For control from automation apps like Tasker, see
[Remote Control](/docs/android/integrations#remote-app-control-with-intents).

## Desktop

### Startup Settings

Under **Settings → Startup**:

- **Launch app at login**: starts WG Tunnel in the system tray when you log in. Required by the two
  options below.
- **Restore tunnel at login**: turns your last active tunnel back on.
- **Restore auto-tunnel at login**: turns auto-tunneling back on, so it decides which tunnel starts.
  Only one of the two restore options can be on.

To block traffic before you even log in, use the kill switch's
[Protect on system startup](/docs/kill-switch#desktop).

### System Tray

WG Tunnel runs in the system tray, with an icon that shows whether a tunnel is connected. Closing the
window keeps it running there. Use **Minimize to Tray** to hide the window, and **Exit** to quit the
app. Tunnels keep running after you exit, since the WG Tunnel service manages them.
