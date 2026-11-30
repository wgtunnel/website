import React from 'react';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import type { SponsorEntry, SponsorsData } from '../../../plugins/sponsors';
import styles from './styles.module.css';

const SPONSOR_URL = 'https://github.com/sponsors/zaneschepke';
const COMPACT_SUPPORTERS = 20;

function SponsorLink({ sponsor, size }: { sponsor: SponsorEntry; size: 'xl' | 'lg' | 'md' }) {
    return (
        <a
            className={`${styles.sponsor} ${styles[size]}`}
            href={sponsor.url}
            target="_blank"
            rel="noopener noreferrer"
            title={sponsor.name}
        >
            {sponsor.avatarUrl ? (
                <img className={styles.avatar} src={sponsor.avatarUrl} alt="" loading="lazy" />
            ) : (
                <span className={`${styles.avatar} ${styles.initial}`} aria-hidden="true">
                    {sponsor.name.charAt(0).toUpperCase()}
                </span>
            )}
            <span className={styles.name}>{sponsor.name}</span>
        </a>
    );
}

// `compact` is the homepage version: at most COMPACT_SUPPORTERS supporter names.
export default function Sponsors({ compact = false }: { compact?: boolean }): React.ReactElement {
    const { sponsors } = usePluginData('wgtunnel-sponsors') as SponsorsData;
    const byTier = (tier: string) => sponsors.filter((s) => s.tier === tier);
    const top = byTier('Top Sponsor');
    const regular = byTier('Sponsor');
    const backers = byTier('Backer');
    const supporters = byTier('Supporter').filter((s) => !s.anonymous);
    const anonymous = byTier('Supporter').length - supporters.length;
    // The homepage shows a capped list; /sponsors shows everyone.
    const shown = compact ? supporters.slice(0, COMPACT_SUPPORTERS) : supporters;
    const hidden = supporters.length - shown.length;

    if (!sponsors.length) {
        return (
            <p className={styles.empty}>
                No public sponsors yet. <a href={SPONSOR_URL}>Be the first!</a>
            </p>
        );
    }

    return (
        <div className={styles.sponsors}>
            {top.length > 0 && (
                <section>
                    <h3 className={styles.tierTitle}>Top Sponsors</h3>
                    <div className={styles.grid}>
                        {top.map((s) => <SponsorLink key={s.id ?? s.login} sponsor={s} size="xl" />)}
                    </div>
                </section>
            )}
            {regular.length > 0 && (
                <section>
                    <h3 className={styles.tierTitle}>Sponsors</h3>
                    <div className={styles.grid}>
                        {regular.map((s) => <SponsorLink key={s.id ?? s.login} sponsor={s} size="lg" />)}
                    </div>
                </section>
            )}
            {backers.length > 0 && (
                <section>
                    <h3 className={styles.tierTitle}>Backers</h3>
                    <div className={styles.grid}>
                        {backers.map((s) => <SponsorLink key={s.id ?? s.login} sponsor={s} size="md" />)}
                    </div>
                </section>
            )}
            {(supporters.length > 0 || anonymous > 0) && (
                <section>
                    <h3 className={styles.tierTitle}>Supporters</h3>
                    <ul className={styles.names}>
                        {shown.map((s) => (
                            <li key={s.id ?? s.login}>
                                <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
                            </li>
                        ))}
                        {anonymous > 0 && (
                            <li className={styles.anonymous}>
                                +{anonymous} Liberapay {anonymous === 1 ? 'patron' : 'patrons'}
                            </li>
                        )}
                        {hidden > 0 && (
                            <li className={styles.more}>
                                +{hidden} more · <Link to="/sponsors">See everyone</Link>
                            </li>
                        )}
                    </ul>
                </section>
            )}
        </div>
    );
}
