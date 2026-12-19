---
slug: the-road-ahead
title: The Road Ahead
authors: [zane]
date: 2026-12-18
tags: [announcements]
---

I wanted to take some time and reflect on the past year for WG Tunnel. It was a big year for the project and I want to
highlight all that has been accomplished in that time.

I also want to be open and transparent about where the project stands. **To keep up the current pace on WG Tunnel instead
of taking another job, I need support to average about $2,000 a month by March.** Right now it's about $665, so I'm looking to
close a gap of roughly $1,300 a month, through monthly support, one-time donations, or both.

{/* truncate */}

## What Was Delivered

In February, I shipped the first version of WG Tunnel for desktop. This initial version took an immense amount of work. I
spent the entire winter building it. Since then, I've spent just as much time on version 2 of the desktop app, moving
from a heavy JVM-based app to a natively compiled one that shares a core with Android.

Across Android, desktop, and core, the year added up to:

- **57 app releases**, 37 on Android and 20 on desktop
- **90 releases of the shared core** that both apps now run on
- **Over 1,000 commits**

And I'm still not done for the year.

Some of the bigger pieces:

- **[A shared core](https://github.com/wgtunnel/core).** Android and desktop now run on the same backend, so new features land on both.
- **[Desktop on every platform](/download).** Windows, macOS, and Linux (including arm64), with most of Android's existing features.
- **[Deferred endpoint bootstrapping](/docs/deferred-endpoint-bootstrapping).** An architectural rework of how tunnels start, enabling immediate protection against leaks and reliable starts even when there is no network.
- **[Seamless roaming and recovery](/docs/tunnel-recovery).** Tunnels stay up as you move between networks.
- **[Multihop](/docs/multihop).** Route one tunnel through another.
- **[Encrypted tunnel DNS and split DNS](/docs/dns).**
- **[AmneziaWG 3.x support](/docs/amneziawg).**
- **[Strict split tunneling](/docs/split-tunneling), [app lock](/docs/security-and-backup), and a [home screen widget](/docs/startup-and-quick-access)** on Android.

These are just the highlights. There were many more features and improvements this year than I can fit here.

## How I Work on WG Tunnel

I dedicate more than 40 hours a week to WG Tunnel. I work on it 7 days a week, averaging 6 hours a day, with only a few days
off here and there. Not all of that is code. A good amount of it is investigating issues, answering emails, replying to Play
reviews, thanking donors, and researching how to build the app right.

As many of you know, I try very hard to answer every message, issue, donation, and review. Staying close and available to the people who use WG
Tunnel is the part I enjoy most, and a big part of why it keeps getting better. This is something I want to keep doing.

I do all of this alongside part-time work, building a house for my family by myself, and being a husband and a father of one,
with our second on the way.

## The Numbers

Here's what the project brought in over the past year. Most of it is one-time donations, so some months are much lower
than others.

| Source | Past year | Per month |
|---|---|---|
| Ko-fi | about $3,400 | about $285 |
| GitHub Sponsors | $2,588 | about $215 |
| Liberapay | $1,332 | about $110 |
| Crypto | about $670 | about $55 |
| **Total** | **about $8,000** | **about $665** |

About 93% of Ko-fi support was one-time donations.

And here's what it costs to run:

| Cost | Per month |
|---|---|
| Development tools | $30 |
| Hosting | $20 |
| Apple code signing | $10 |
| Windows code signing | $10 |
| Domains | about $1 |
| **Total** | **about $71** |

On top of that, I buy test devices when I need them, like an additional phone this year for about $200.

After costs, that leaves about $6,950 for the year, or around $580 a month, for roughly 2,180 hours of work. That's
**about $3.20 an hour** before taxes. The US federal minimum wage is $7.25.

## A Fork in the Road

For the past year and a half, I've been living mostly off savings to build all of this. That can't last, so I have a
choice to make. I either pick up another part-time job, or WG Tunnel becomes a real part-time income. I need to
make that decision by March.

My first goal is **$2,000 a month**. That's still only about $10.50 an hour for the time I put in, but it would let me
keep WG Tunnel as my main work instead of taking another job. It's a first step. Longer term, I'd love to work on WG
Tunnel full time.

I'm not only relying on donations. I'm also reaching out to companies and projects about sponsoring WG Tunnel, on the
same terms as everyone else.

I'm not asking for a handout. I want to keep shipping real features and giving real support, the same way I always have.

Three different companies have offered to buy WG Tunnel's Google Play listing. WG Tunnel is open source under the MIT
license, so they weren't after the code. Anyone can use that for free. They wanted the listing and its users, so they
could add ads and paywalls. I've turned them all down, and I always will, as I [promised](/about#my-promise).

I also won't accept government funding or funding with strings attached. Sponsors get recognition, not a say in the roadmap. Your support is what keeps WG Tunnel independent.

If we don't reach the goal, WG Tunnel isn't going away. I won't let the project die. But with a second job, I'd only be
able to work on it a few hours at night and on weekends. A critical fix that might normally take me a day or two now could take a week
or more, and smaller issues would wait even longer. Most of the roadmap below would stall.

## Where I Want the Project to Go

First up is a new kill switch for Android. It replaces Lockdown mode and works with both VPN and proxy mode, like it
does on desktop.

After that, here's what's next. Most of these are among the most requested features.

- **Failover.** Switch to another tunnel, or stop the tunnel, when your server goes down.
  ([#1228](https://github.com/wgtunnel/android/issues/1228), [#985](https://github.com/wgtunnel/android/issues/985))
- **Split tunneling by country (GeoIP).** Choose countries whose traffic skips the tunnel.
  ([#1300](https://github.com/wgtunnel/android/issues/1300))
- **Split tunneling on desktop.** Choose which apps use the tunnel.
  ([desktop#20](https://github.com/wgtunnel/desktop/issues/20))
- **Upstream proxy.** Route your WireGuard connection through a proxy.
  ([#418](https://github.com/wgtunnel/android/issues/418))
- **Hosts file support**, and possibly DNS block lists.
  ([#207](https://github.com/wgtunnel/android/issues/207))
- **Bringing desktop closer to Android**, like app lock and backup and restore.
- **Running more than one tunnel at once.** This one is a bigger project, so it's further out.
  ([#1383](https://github.com/wgtunnel/android/issues/1383))

Over the next few months, I'll be pushing extra hard on these, so you can see what your support makes possible.
You can upvote these issues, or [fund one](/sponsors#fund-a-feature) to help it get built sooner.

## How You Can Help

About 250,000 people use WG Tunnel across Android and desktop, and fewer than 1 in 500 users support it today.
For many of you, WG Tunnel is how you stay connected under heavy internet censorship, often in countries where donating
isn't possible. Support from those who are able helps keep it free for everyone. For example, about 270 people giving $5 a month would close the gap.

- **Give monthly.** Monthly support helps most, because I can plan around it. Monthly sponsors on
  [GitHub](https://github.com/sponsors/zaneschepke) and patrons on [Liberapay](https://liberapay.com/zaneschepke) are
  recognized on the [Sponsors page](/sponsors), the main website page, and in the WG Tunnel READMEs, starting at $3 a month.
- **Fund a feature.** Want something sooner? You can [put a one-time donation toward a feature](/sponsors#fund-a-feature).
- **Give once.** [Ko-fi](https://ko-fi.com/zaneschepke) and [crypto](/donate) work well for one-time donations.
- **Sponsor as a company.** If your company or project relies on WG Tunnel, or just wants to support the project, I'd love to hear
  from you at [support@wgtunnel.com](mailto:support@wgtunnel.com).
- **Help without money.** Translations, testing, bug reports, and telling others about WG Tunnel all help too. I know many of you already do this, and I'm immensely grateful.

All the options are on the [Donate page](/donate).

## Thank You

Thank you for using WG Tunnel, and for any support you're able to give. I'm truly grateful for
the community that has grown around the app and all of the support you have given me thus far.

Zane
