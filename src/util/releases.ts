// Shared GitHub release lookups. The version pill, checksums and download buttons on a page
// all read the same releases, so they share one request per release URL to stay well under
// GitHub's unauthenticated rate limit (60 requests per hour per visitor).

export interface ReleaseAsset {
    name: string;
    browser_download_url: string;
    digest?: string | null;
}

export interface Release {
    tag_name?: string;
    assets: ReleaseAsset[];
}

// Re-fetch after a while, so a page left open doesn't link to a replaced nightly build.
const MAX_AGE_MS = 10 * 60 * 1000;

const cache = new Map<string, {at: number; promise: Promise<Release>}>();

export function fetchRelease(url: string): Promise<Release> {
    const cached = cache.get(url);
    if (cached && Date.now() - cached.at < MAX_AGE_MS) {
        return cached.promise;
    }
    const promise = fetch(url)
        .then((response) => {
            if (!response.ok) {
                throw new Error('Failed to fetch release data');
            }
            return response.json();
        })
        .then((data) => {
            if (!Array.isArray(data?.assets)) {
                throw new Error('No assets found in the release');
            }
            return data as Release;
        });
    // Drop failures so the next caller retries.
    promise.catch(() => cache.delete(url));
    cache.set(url, {at: Date.now(), promise});
    return promise;
}

export function findAsset(release: Release, filenameRegex: RegExp): ReleaseAsset | undefined {
    return release.assets.find((asset) => filenameRegex.test(asset.name));
}

/** The asset's SHA-256 in hex, from GitHub's "sha256:<hex>" digest. */
export function sha256Of(asset: ReleaseAsset | undefined): string | null {
    const match = asset?.digest?.match(/^sha256:([0-9a-f]{64})$/i);
    return match ? match[1].toLowerCase() : null;
}
