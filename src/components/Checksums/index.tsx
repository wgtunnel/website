import React, { useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import { FiCheck, FiCopy } from 'react-icons/fi';
import { fetchRelease, findAsset, sha256Of } from '../../util/releases';
import styles from './styles.module.css';

interface ChecksumFile {
    label: string;
    regex: RegExp;
}

interface ChecksumsProps {
    releaseUrl: string;
    files: ChecksumFile[];
    verifyHref: string;
}

interface Row {
    label: string;
    name: string;
    sha256: string;
}

type State = { status: 'loading' } | { status: 'error' } | { status: 'ready'; rows: Row[] };

function CopyButton({ value, label }: { value: string; label: string }): React.ReactElement {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!copied) {
            return;
        }
        const timer = setTimeout(() => setCopied(false), 1500);
        return () => clearTimeout(timer);
    }, [copied]);

    return (
        <button
            type="button"
            className={styles.iconButton}
            title={copied ? 'Copied' : 'Copy SHA-256'}
            aria-label={`Copy SHA-256 for ${label}`}
            onClick={() => {
                navigator.clipboard?.writeText(value).then(() => setCopied(true), () => {});
            }}
        >
            {copied ? <FiCheck size={16} /> : <FiCopy size={16} />}
        </button>
    );
}

// SHA-256 checksums for a release's files, read from GitHub's asset digests, so the hash
// shown is the one GitHub has for the file the download buttons fetch.
export default function Checksums({ releaseUrl, files, verifyHref }: ChecksumsProps): React.ReactElement {
    const [state, setState] = useState<State>({ status: 'loading' });

    useEffect(() => {
        let cancelled = false;
        fetchRelease(releaseUrl)
            .then((release) => {
                const rows = files.flatMap((file) => {
                    const asset = findAsset(release, file.regex);
                    const sha256 = sha256Of(asset);
                    return asset && sha256 ? [{ label: file.label, name: asset.name, sha256 }] : [];
                });
                if (!cancelled) {
                    setState(rows.length ? { status: 'ready', rows } : { status: 'error' });
                }
            })
            .catch(() => {
                if (!cancelled) {
                    setState({ status: 'error' });
                }
            });
        return () => {
            cancelled = true;
        };
        // files is an inline literal in MDX, so it changes identity every render.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [releaseUrl]);

    const releasesPage = releaseUrl
        .replace('https://api.github.com/repos/', 'https://github.com/')
        .replace('/releases/tags/', '/releases/tag/');

    return (
        <details className={styles.checksums}>
            <summary>SHA-256 checksums</summary>
            {state.status === 'loading' && <p className={styles.note}>Loading…</p>}
            {state.status === 'error' && (
                <p className={styles.note}>
                    Couldn't load checksums. They're listed next to each file on the{' '}
                    <a href={releasesPage} target="_blank" rel="noopener noreferrer">
                        release page
                    </a>
                    .
                </p>
            )}
            {state.status === 'ready' && (
                <ul className={styles.list}>
                    {state.rows.map((row) => (
                        <li key={row.name} className={styles.row}>
                            <div className={styles.name}>{row.name}</div>
                            <div className={styles.hashBox}>
                                <span className={styles.hash}>{row.sha256}</span>
                                <CopyButton value={row.sha256} label={row.label} />
                            </div>
                        </li>
                    ))}
                </ul>
            )}
            <p className={styles.note}>
                <Link to={verifyHref}>How to verify your download</Link>
            </p>
        </details>
    );
}
