---
sidebar_position: 2
slug: /desktop/background-service
---

# Background Service

On every platform, a background service (the daemon) manages tunnels, routes, and the kill switch. It
runs with administrator privileges and starts at boot, so the [kill switch](/docs/kill-switch#desktop)
and [startup settings](/docs/startup-and-quick-access#desktop) work before and after you log in. The
app itself runs as you, and talks to the daemon over a local connection. See
[Security Design](/docs/security-design#desktop-architecture) for how that's protected.

| Platform | Runs as |
|---|---|
| Windows | The `wgtunnel-daemon` Windows service |
| macOS | A background service you approve once in **System Settings** |
| Linux | The `wgtunnel-daemon` systemd service. On Arch, [enable it yourself](/docs/desktop/platform-notes#linux) after installing |

## Status Messages

The app shows a message when something is wrong with the daemon:

- **Syncing with daemon**: the app reached the daemon and is waiting for the state of your tunnels.
  This usually clears in a moment.
- **The daemon is not running**: tunnels can't start until it does. On Windows and on Linux with
  `systemd`, **Copy Start Command** copies the command to start it.
- **The kill switch is still blocking all traffic**: the daemon stopped while the kill switch was on,
  and left its rules in place so nothing leaks. Start the daemon again, or choose **Remove block**,
  which asks for administrator permission and turns the kill switch off.
- **The running daemon is older than this app**: an update installed a new app, but the old daemon is
  still running. Choose **Restart service**, or on Windows and Linux, copy the restart command. On
  macOS the app restarts it for you.
- **WG Tunnel was updated, restart the app**: a package manager updated the daemon while the app was
  open. Choose **Restart now**. Your tunnels stay connected.
- **WG Tunnel needs your approval** <MacOS />: approve the background service or Wi-Fi helper in
  **System Settings → General → Login Items & Extensions**.

## Removing the Background Service

- <Windows /> <Linux /> Uninstalling the app stops and removes the service, along with any kill
  switch rules it left in place. Updating keeps them, so you stay protected while the new version
  starts.
- <MacOS /> macOS can't remove a background service when you delete the app. Before uninstalling,
  choose **Support → Remove background service** in the app. It turns off the kill switch, then
  stops and unregisters the daemon and the Wi-Fi helper. Then delete the app, or run
  `brew uninstall --zap wg-tunnel` if you installed it with Homebrew. If you skip this, the daemon
  keeps running until you restart your Mac.
