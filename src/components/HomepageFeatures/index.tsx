import React, {ReactNode} from 'react';
import clsx from 'clsx';
import { MdOutlineBolt, MdDns, MdDesktopWindows, MdSwapHoriz, MdOutlineCallMerge, MdCallSplit } from 'react-icons/md'
import { LiaExchangeAltSolid } from 'react-icons/lia'
import { BiSolidLockAlt } from 'react-icons/bi'
import { PiShieldWarningBold, PiCodeBold } from 'react-icons/pi'
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';


type FeatureItem = {
  title: string;
  link: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Auto-Tunneling',
    link: '/docs/auto-tunneling',
    Svg: MdOutlineBolt,
    description: (
      <>
          Tunnels automatically turn on, off, or switch based on your network conditions, fully customizable per network.
      </>
    ),
  },
  {
    title: 'Kill Switch',
    link: '/docs/kill-switch',
    Svg: BiSolidLockAlt,
    description: (
      <>
        A system-wide, tunnel-independent kill switch that blocks all traffic outside the tunnel, on both Android and desktop.
      </>
    ),
  },
  {
    title: 'AmneziaWG Support',
    link: '/docs/amneziawg',
    Svg: PiShieldWarningBold,
    description: (
      <>
        First class support for AmneziaWG 2.0 through 3.1 alongside standard WireGuard, for robust protection on restrictive networks.
      </>
    ),
  },
  {
    title: 'Multihop',
    link: '/docs/multihop',
    Svg: MdOutlineCallMerge,
    description: (
        <>
            Run a tunnel inside another with layered encryption, so no single server sees both your IP and your traffic.
        </>
    ),
  },
  {
    title: 'Split & Encrypted DNS',
    link: '/docs/dns',
    Svg: MdDns,
    description: (
      <>
        Resolve DNS through the tunnel via plain DNS, DoT, or DoH, and optionally split resolution by domain suffix.
      </>
    ),
  },
  {
    title: 'Split Tunneling',
    link: '/docs/split-tunneling',
    Svg: MdCallSplit,
    description: (
      <>
        Choose which apps use the tunnel and which bypass it, per tunnel or for all of them, on Android and desktop.
      </>
    ),
  },
  {
    title: 'Local Proxy Mode',
    link: '/docs/app-modes#proxy',
    Svg: LiaExchangeAltSolid,
    description: (
      <>
        Expose any tunnel over a local SOCKS5 or HTTP proxy for individual apps or other devices to use.
      </>
    ),
  },
  {
    title: 'Tunnel Recovery',
    link: '/docs/tunnel-recovery',
    Svg: MdSwapHoriz,
    description: (
      <>
        Monitors handshake health and recovers from network switches, NAT issues, endpoint failures, and server IP changes, all without leaking traffic.
      </>
    ),
  },
  {
    title: 'Fully Native, Everywhere',
    link: '/docs/security-design#native-apps',
    Svg: MdDesktopWindows,
    description: (
        <>
            Android and desktop are both genuinely native apps with native performance. Desktop compiles to native executables, running the tunnel as a background service.
        </>
    ),
  },
];

function Feature({ title, link, Svg, description }: FeatureItem) {
    return (
        <div className={clsx('col col--4')}>
            <Link to={link} className={styles.featureCard}>
                <div className={styles.headerRow}>
                    <Svg className={styles.featureSvg} role="img" />
                    <Heading as="h3" className={styles.featureTitle}>{title}</Heading>
                </div>
                <p className={styles.featureDescription}>{description}</p>
            </Link>
        </div>
    );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <div className={styles.features}>
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
        <Link to="/about" className={styles.independent}>
          <div className={styles.headerRow}>
            <PiCodeBold className={styles.featureSvg} role="img" />
            <Heading as="h3" className={styles.featureTitle}>Open Source & Independent</Heading>
          </div>
          <p className={styles.featureDescription}>
            Fully open source, with no telemetry, ads, or proprietary code. Funded by donations, mostly small-dollar contributions from the community, with no investors and no strings attached.
          </p>
        </Link>
        <div className={styles.allFeatures}>
          <Link to="/docs/features" className={styles.learnMore}>
            See all features →
          </Link>
        </div>
    </div>
  );
}
