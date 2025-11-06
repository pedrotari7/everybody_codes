import { getDataFromFile, timer } from '../../utilities';

timer.start();

const findPath = (part: string) => {
    const data = getDataFromFile(6, part);

    const tree = new Map<string, string[]>();

    for (const line of data.split('\n').filter((x) => x)) {
        const [parent, child] = line.split(':');
        tree.set(parent, child.split(','));
    }

    const paths: string[][] = [];
    const queue: [string, string[]][] = [['RR', ['RR']]];

    while (queue.length) {
        const [node, path] = queue.shift()!;

        if (['BUG', 'ANT'].includes(node)) continue;

        if (node === '@') {
            paths.push(path);
            continue;
        }

        const children = tree.get(node);

        if (!children) {
            continue;
        }

        for (const child of children) {
            queue.push([child, [...path, child]]);
        }
    }

    const findUnique = (paths: string[][]) => {
        const lengths = paths.map((p) => p.length);

        for (const path of paths) {
            if (lengths.filter((l) => l === path.length).length === 1) {
                return path;
            }
        }
        return [];
    };

    return findUnique(paths);
};

const firstLetter = (path: string[]) => path.map((p) => p[0]).join('');

console.log('I', findPath('I').join(''));
console.log('II', firstLetter(findPath('II')));
console.log('III', firstLetter(findPath('III')));

timer.stop();
