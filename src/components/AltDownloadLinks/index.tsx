import React from 'react';
import { downloadLatestAsset } from '../../util/downloadLatestAsset';
import styles from './styles.module.css';

interface AltDownload {
    label: string;
    regex: RegExp;
}

interface AltDownloadLinksProps {
    releaseUrl: string;
    items: AltDownload[];
    lead?: string;
}

// Small text links under a main download button, for the smaller per-arch files.
export default function AltDownloadLinks({ releaseUrl, items, lead }: AltDownloadLinksProps): React.ReactElement {
    return (
        <p className={styles.links}>
            {lead && <span>{lead} </span>}
            {items.map((item, index) => (
                <React.Fragment key={item.label}>
                    {index > 0 && <span aria-hidden="true"> · </span>}
                    <button
                        type="button"
                        className={styles.link}
                        onClick={() => downloadLatestAsset(releaseUrl, item.regex)}
                    >
                        {item.label}
                    </button>
                </React.Fragment>
            ))}
        </p>
    );
}
