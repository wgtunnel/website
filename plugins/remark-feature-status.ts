// Turns table cells holding only a feature status mark into styled chips.
// A trailing ¹ to ⁹ on a check stays as a footnote mark next to the chip.

type Node = {type: string; value?: string; children?: Node[]; [key: string]: unknown};

const STATUSES: Record<string, {className: string; title: string}> = {
    '✓': {className: 'ft ft-yes', title: 'Available'},
    Root: {className: 'ft ft-root', title: 'Needs a rooted device'},
    '—': {className: 'ft ft-no', title: 'Not available yet'},
    'N/A': {className: 'ft ft-na', title: "Doesn't apply to this platform"},
};

const NOTES = '¹²³⁴⁵⁶⁷⁸⁹';

function span(className: string, children: Node[], title?: string): Node {
    const attributes = [{type: 'mdxJsxAttribute', name: 'className', value: className}];
    if (title) attributes.push({type: 'mdxJsxAttribute', name: 'title', value: title});
    return {type: 'mdxJsxTextElement', name: 'span', attributes, children};
}

function chip(cell: Node): Node[] | null {
    if (cell.children?.length !== 1 || cell.children[0].type !== 'text') return null;
    let text = (cell.children[0].value ?? '').trim();
    let note = '';
    if (NOTES.includes(text.slice(-1)) && text.length > 1) {
        note = String(NOTES.indexOf(text.slice(-1)) + 1);
        text = text.slice(0, -1);
    }
    const status = STATUSES[text];
    if (!status) return null;
    const mark = span(status.className, [{type: 'text', value: text}], status.title);
    if (!note) return [mark];
    return [span('ft-noted', [mark, span('ft-note', [{type: 'text', value: note}])])];
}

function text(node: Node): string {
    return node.value ?? node.children?.map(text).join('') ?? '';
}

function setProperties(node: Node, properties: Record<string, string>): void {
    const data = (node.data ?? {}) as {hProperties?: Record<string, string>};
    data.hProperties = {...data.hProperties, ...properties};
    node.data = data;
}

// Tables with chips get a class, and each cell its column's name, so they can stack on small screens.
function table(node: Node): void {
    const [header, ...rows] = node.children ?? [];
    let chips = false;
    for (const row of rows) {
        for (const cell of row.children ?? []) {
            const replacement = chip(cell);
            if (replacement) {
                cell.children = replacement;
                chips = true;
            }
        }
    }
    if (!chips || !header) return;
    const labels = (header.children ?? []).map(text);
    setProperties(node, {className: 'feature-table'});
    for (const row of rows) {
        row.children?.forEach((cell, i) => setProperties(cell, {'data-label': labels[i] ?? ''}));
    }
}

function walk(node: Node): void {
    if (node.type === 'table') return table(node);
    node.children?.forEach(walk);
}

export default function remarkFeatureStatus() {
    return (tree: Node) => walk(tree);
}
