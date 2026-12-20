import React from 'react';
import DocBreadcrumbs from '@theme-original/DocBreadcrumbs';
import type DocBreadcrumbsType from '@theme/DocBreadcrumbs';
import type {WrapperProps} from '@docusaurus/types';
import DocsVersions from '@site/src/components/DocsVersions';

type Props = WrapperProps<typeof DocBreadcrumbsType>;

// Every doc shows which app versions the docs cover, beside the breadcrumbs
export default function DocBreadcrumbsWrapper(props: Props): React.ReactElement {
    return (
        <div className="docs-breadcrumbs-row">
            <DocBreadcrumbs {...props} />
            <DocsVersions />
        </div>
    );
}
