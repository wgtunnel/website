import React from 'react';

const ITEMS = [
    {className: 'ft ft-yes', mark: '✓', label: 'Available'},
    {className: 'ft ft-root', mark: 'Root', label: 'Needs a rooted device'},
    {className: 'ft ft-no', mark: '—', label: 'Not available yet'},
    {className: 'ft ft-na', mark: 'N/A', label: "Doesn't apply"},
];

// Key for the status chips
export default function FeatureLegend(): React.ReactElement {
    return (
        <div className="ft-legend">
            {ITEMS.map((item) => (
                <span key={item.mark} className="ft-legend__item">
                    <span className={item.className}>{item.mark}</span>
                    {item.label}
                </span>
            ))}
        </div>
    );
}
