---
sidebar_position: 9
slug: /auto-tunneling
---

# Auto-Tunneling

Auto-tunneling automatically connects and disconnects tunnels based on your active network. To enable
it, open the Auto-Tunneling screen (the bolt icon in the bottom navigation bar on Android; the
Auto-Tunneling section on desktop) and tap Start. Independently toggle it for Wi-Fi, Ethernet, and (on
Android) mobile data.

## Which Tunnel Is Used

Each network type has a **preferred tunnel**, which is your
[default tunnel](/docs/tunnels#wireguard-and-amneziawg) unless you choose another. On Wi-Fi, a
[mapped tunnel](#trusted-wi-fi-names-tunnel-mapping--bssid-matching) for that network wins over both.

## Manual Override

If you turn a tunnel on or off by hand while auto-tunneling is running, auto-tunneling leaves your
choice alone until you connect to a different network (another Wi-Fi network, moving to Ethernet or
mobile data, and so on), then resumes as normal.

Briefly losing the connection doesn't count. If the Wi-Fi drops or your computer sleeps, and you
reconnect to the same network, your choice still holds. If you use BSSIDs in your trusted networks or
tunnel rules, moving to a different access point counts as a different network.

## More Options

- **Stop on no network**: Stops the tunnel while the device has no network connection at all.
- **Stop tunnel on captive portal** <Android />: Keeps tunnels off on a Wi-Fi network with a sign-in
  page (like a hotel or airport) until you've signed in.
- **Treat unusable Wi-Fi as mobile data** <Android />: On by default. When Android moves your traffic
  to mobile data because a Wi-Fi network has no internet or a weak connection, auto-tunneling applies
  your mobile data rules instead of that Wi-Fi's. Turn it off if a Wi-Fi network works fine but
  Android still flags it.
- **Wi-Fi stop delay** <Android />: 10 seconds by default. Only stops tunnels on a trusted Wi-Fi network
  after it has stayed connected this long, so Wi-Fi that keeps dropping, like at the edge of your
  network's range, doesn't turn the tunnel off and on.
- **Delay switching on Android Auto** <Android />: Waits 30 seconds before reacting while Android Auto is
  connected, since some cars turn their Wi-Fi on and off repeatedly.
- **Start on boot**: see [Startup and Quick Access](/docs/startup-and-quick-access).

## Network Priority

When more than one network is connected, Ethernet wins, then Wi-Fi, then mobile data. Desktop only has
Wi-Fi and Ethernet.

Android and macOS treat the Wi-Fi name (SSID) as location data, so reading it needs location
permission. On Android, see [Wi-Fi Detection Method](#wi-fi-detection-method-android-only) for ways
around that.

### Wi-Fi Detection Method <Android /> {/* #wi-fi-detection-method-android-only */}

Choose how WG Tunnel retrieves Wi-Fi details, such as the network name, for auto-tunneling. Each option has trade-offs:

- **Default**: Uses Android's recommended API based on your device version. It's reliable but may query location data frequently on newer devices.
- **Legacy**: Relies on older Android APIs. This reduces location queries but might not work well on some modern devices.
- **Shizuku**: Leverages [Shizuku](https://shizuku.rikka.app/) to fetch the Wi-Fi name via a shell (no root needed), avoiding location permissions entirely, but requires the Shizuku service to be running. Without root, Shizuku usually has to be started again by hand after every reboot, and until then auto-tunneling can't read the Wi-Fi name.
- **Root**: Uses a root shell for direct access. No location permissions or services are required, but your device must be rooted.

## Trusted Wi-Fi Names, Tunnel Mapping & BSSID Matching

- **Trusted Wi-Fi names**: auto-tunneling turns tunnels off on these networks.
- **Tunnel mapping**: use a specific tunnel on a given network instead of the default, like one tunnel
  at home and another at work.
- **BSSID matching**: match a specific access point by its hardware address instead of the network
  name, for mesh or enterprise Wi-Fi where many access points share a name.

## Use Name Wildcards

Use patterns in trusted names, mapped names, and BSSID rules.

> **Note:** Escape special characters in Wi-Fi names with a leading `\`, for example `\(5G\) Wifi*`. The characters that need escaping are `.^$+{}[]|()` and `*?`, when they're part of the actual Wi-Fi name.

Supported wildcards:
- `*`: Matches any sequence of characters.
    - Examples:
        - Trust all networks: `*`
        - Trust networks starting with "Home": `Home*`
- `!`: Blacklists a network (marks as untrusted).
    - Example: Blacklist "Guest Wi-Fi": `!Guest Wi-Fi`
- `?`: Matches any single character.
    - Example: Trust "Home" followed by one character: `Home?`

Combine them for advanced rules. For example, to trust every Wi-Fi network except public ones, add
these to your trusted names:

```text
*
!Guest Wi-Fi
!Starbucks*
```

`*` trusts everything, and the `!` entries take those networks back out, so tunnels stay on there. A
`!` entry only removes networks, so a list with nothing but `!` entries trusts nothing.

Wildcards only work with **Use rule wildcards** turned on. Without it, every entry has to match the
name or BSSID exactly.

## Which Tunnel Starts

On Wi-Fi that isn't trusted, auto-tunneling picks the most specific rule, checking in this order:

1. A tunnel mapped to this access point's exact BSSID.
2. A tunnel mapped to this network's exact name.
3. A tunnel whose BSSID wildcard matches.
4. A tunnel whose name wildcard matches.
5. Your default tunnel, or the first tunnel if you haven't set a default.

When more than one tunnel matches a wildcard, the one with the longest matching pattern wins, since a
longer pattern is usually more specific (`Office-5G*` beats `Office*`). A tunnel whose `!` entry matches
the network is skipped. If tunnels still tie, the one higher in your tunnel list wins.

On Ethernet and mobile data, the tunnel set for that network type starts, or your default tunnel if
none is set.
