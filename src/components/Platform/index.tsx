import React, {type ReactNode} from 'react';

type Props = {children?: ReactNode};

// Platform badge
function platform(name: string, label: string) {
    return function Platform({children}: Props): React.ReactElement {
        const badge = <span className={`pf pf-${name}`}>{label}</span>;
        if (!children) return badge;
        return (
            <div className="pf-card">
                {badge}
                {children}
            </div>
        );
    };
}

export const Android = platform('android', 'Android');
export const Desktop = platform('desktop', 'Desktop');
// Desktop operating systems share the desktop color
export const MacOS = platform('desktop', 'macOS');
export const Windows = platform('desktop', 'Windows');
export const Linux = platform('desktop', 'Linux');

// Android and desktop cards side by side
export function PlatformSplit({children}: Props): React.ReactElement {
    return <div className="pf-split">{children}</div>;
}
