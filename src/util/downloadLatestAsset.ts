import { fetchRelease, findAsset } from './releases';

export const downloadLatestAsset = async (
    releaseUrl: string,
    filenameRegex: RegExp
): Promise<void> => {
    try {
        const release = await fetchRelease(releaseUrl);
        const matchingAsset = findAsset(release, filenameRegex);

        if (!matchingAsset) {
            alert('No matching file found in the latest release.');
            return;
        }

        const link = document.createElement('a');
        link.href = matchingAsset.browser_download_url;
        link.download = matchingAsset.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } catch (error) {
        console.error('Download error:', error);
        alert('An error occurred while trying to download. Please try again or use the releases page.');
    }
};
