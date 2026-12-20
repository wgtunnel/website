import React from 'react';
import {docsVersions} from '@site/docsVersions';

// App versions the docs were last checked against
export default function DocsVersions(): React.ReactElement {
    return (
        <div className="docs-versions" title="App versions these docs cover">
            <span className="pf pf-android">Android {docsVersions.android}</span>
            <span className="pf pf-desktop">Desktop {docsVersions.desktop}</span>
        </div>
    );
}
