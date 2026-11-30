import type { LoadContext, Plugin } from '@docusaurus/types';

// Published daily by https://github.com/wgtunnel/sponsors, which also triggers a rebuild here.
const SPONSORS_URL = 'https://raw.githubusercontent.com/wgtunnel/sponsors/master/output/sponsors.json';

export interface SponsorEntry {
    name: string;
    login: string;
    avatarUrl: string;
    url: string;
    tier: string;
    provider?: string;
    id?: string;
    // Liberapay accounts with no username or display name.
    anonymous?: boolean;
}

export interface SponsorsData {
    tiers: string[];
    sponsors: SponsorEntry[];
}

export default function sponsorsPlugin(_context: LoadContext): Plugin<SponsorsData> {
    return {
        name: 'wgtunnel-sponsors',
        async loadContent() {
            try {
                const res = await fetch(SPONSORS_URL);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return (await res.json()) as SponsorsData;
            } catch (error) {
                // A failed fetch shouldn't break the site build; the page shows its empty state.
                console.warn(`[wgtunnel-sponsors] Could not load sponsors: ${error}`);
                return { tiers: [], sponsors: [] };
            }
        },
        async contentLoaded({ content, actions }) {
            actions.setGlobalData(content);
        },
    };
}
