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

This is especially useful on Android TV, which doesn't have Android's
[Always-on VPN](#always-on-vpn) setting, so these are the way to get a tunnel running automatically
after a reboot.

### Always-On VPN

Android's Always-on VPN lets Android itself start WG Tunnel at boot, after an app update, and whenever
WG Tunnel was stopped and Android brings the VPN back. With it set up, Start on boot isn't needed.

It takes two settings, one in each place:

1. In WG Tunnel, **Settings → Android Integrations → Allow Always-On VPN** must be on. Without it,
   WG Tunnel ignores Android's start request and nothing starts.
2. In Android's VPN settings, set WG Tunnel as the **Always-on VPN**. **Native kill switch**, on the
   same Android Integrations screen, opens those settings. "Block connections without VPN" also lives
   there.

:::important

**Allow Always-On VPN** is on for new installs since 5.10.0, but stays **off** if you upgraded from an
older version. If Android's Always-on VPN doesn't seem to start anything, check this setting first.

:::

#### What Starts

When Android starts WG Tunnel through Always-on VPN, WG Tunnel decides what to run, in this order:

1. The **kill switch** comes up first if it's on, whenever WG Tunnel starts, even if Allow Always-On
   VPN is off. Traffic is blocked before any tunnel decision is made. See
   [Kill Switch](/docs/kill-switch#android).
2. If **Allow Always-On VPN** is off, nothing else happens.
3. If **auto-tunneling** is on, its service starts and decides which tunnel runs, or none (on a
   trusted Wi-Fi network, for example). Always-on never overrides it, and never turns
   auto-tunneling on if it's off.
4. Otherwise your **default tunnel** starts, but only if no tunnel is already running. Always-on
   never replaces a tunnel you started.

The tunnel starts in your current [app mode](/docs/app-modes), whether that's VPN or Local proxy.

#### Turning Tunnels Off

Turning a tunnel off yourself still works, and Always-on doesn't turn it back on until the next time
Android starts WG Tunnel. With the kill switch on, traffic stays blocked until a tunnel is up again. Without
it, the VPN closes, and if "Block connections without VPN" is on, Android blocks traffic until a
tunnel is on again.

:::note
If you pick another VPN app or turn off Always-on VPN in Android's settings, Android revokes WG
Tunnel's VPN. WG Tunnel then stops its tunnels and the kill switch, and doesn't bring them back on its own
until you start a tunnel again or WG Tunnel restarts.
:::

#### Local Proxy Mode

Always-on VPN still starts WG Tunnel in Local proxy mode, so auto-tunneling or your default tunnel
comes up as a proxy, as described above. But without the
[kill switch](/docs/kill-switch#in-local-proxy-mode), a proxy doesn't create a VPN connection, so
Android never sees WG Tunnel as connected:

- With "Block connections without VPN" on, Android blocks **all** traffic, including the proxy's.
  Leave it off in Local proxy mode.
- Android shows no VPN icon or VPN status for the proxy.

To block traffic when the tunnel is down, use VPN mode with Android's "Block connections without
VPN" setting on, or turn on WG Tunnel's [kill switch](/docs/kill-switch#in-local-proxy-mode), which blocks traffic
itself.

### After Updates and Background Restarts

WG Tunnel puts things back the way they were, without Always-on VPN or Start on boot:

- **After an app update**, Android restarts WG Tunnel and it restores what was running.
- **If Android stops WG Tunnel in the background**, for example to free memory, Android restarts its
  service shortly after and WG Tunnel restores what was running. This works in every app mode.

In both cases:

1. The **kill switch** comes back first if it's on.
2. If **auto-tunneling** is on, it resumes and picks the tunnel.
3. Otherwise the tunnels that were running come back. Tunnels you turned off stay off.

The one exception is when Android revoked WG Tunnel's VPN, for example because another VPN app took
over. Then the tunnels that were running aren't brought back (see
[Turning Tunnels Off](#turning-tunnels-off)).

:::tip
Some phone makers stop background apps aggressively and don't let Android restart them. If tunnels
don't come back, exclude WG Tunnel from battery optimization.
:::

### Home Screen Widget

Connect and disconnect tunnels from your home screen, and start or stop auto-tunneling or turn the
[kill switch](/docs/kill-switch#android) on or off. Resize the widget to show your full tunnel list and
control each tunnel on its own.

### Quick Settings Tiles

Two tiles for the notification shade:

- **Tunnel control**: turns the running tunnels off, or your last used tunnels on.
- **Auto-tunnel**: starts or stops auto-tunneling.

### Status Icons

The tiles and status bar icons show what WG Tunnel is doing by shape, since they can't show color. A
plain **W** means a tunnel is connected, a **W** with **!** means it's failing, and a bolt means
auto-tunneling. App shortcuts use matching icons. Nightly builds use their own icons, so you can tell
them apart from a release install.

:::note
Android 12 and later hide the status bar icon of silent notifications, which WG Tunnel's ongoing
notifications are. Pin the tunnel notification with live updates to keep it in the status bar.
:::

### App Shortcuts

Long-press the app icon for **VPN on**, **VPN off**, **Start auto-tunnel**, and **Stop auto-tunnel**.
Turn them on with **App shortcuts** in **Android Integrations**. **VPN on** does nothing if a tunnel
is already running.

### How These Controls Work

The widget, tiles, and shortcuts pick a tunnel the same way. If any tunnels are running, turning off
stops all of them. When nothing is running, turning on starts the tunnels you used last, or your
[default tunnel](/docs/tunnels#wireguard-and-amneziawg) if you haven't used one yet.

If [app lock](/docs/security-and-backup#app-lock) is on, the widget, tiles, shortcuts, and
notification buttons ask you to unlock first, unless you've turned off **Lock quick controls**.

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
app window keeps the app running there. Use **Minimize to Tray** to hide the window, and **Exit** to quit the
app. Tunnels keep running even after you exit the app from the tray, since they're run by the WG
Tunnel service, which keeps running in the background at all times.

**Tray icon color** (under **Appearance**) is **Automatic** by default, which picks a light or dark
icon to suit your taskbar or menu bar. On macOS it follows the menu bar as it changes. Choose
**Light** or **Dark** if the icon is hard to see.
