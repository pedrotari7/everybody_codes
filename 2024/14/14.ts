import { getCharMatrixFromFile, getSplittedDataFromFile, int10, max, SetS, timer } from '../../utilities';

timer.start();

const run = (part: string) => {
    const data: [string, number][][] = getCharMatrixFromFile(14, part, ',').map((row) =>
        row.map((el) => el.split('')).map((v) => [v[0], int10(v.slice(1).join(''))])
    );

    // console.log('data', data);

    const tree = new SetS<[number, number, number]>();

    const m = { U: [2, 1], D: [2, -1], R: [0, 1], L: [0, -1], F: [1, 1], B: [1, 1] };

    for (const row of data) {
        let pos: [number, number, number] = [0, 0, 0];
        for (const [dir, steps] of row) {
            for (let i = 0; i < steps; i++) {
                pos[m[dir][0]] += m[dir][1];
                tree.add([...pos]);
            }
        }
    }

    console.log(
        'tree.values',
        [...tree.values()].sort((v1, v2) => v1[2] - v2[2] || v1[1] - v2[1] || v1[0] - v2[0])
    );

    return tree;
};

console.log('I', max([...run('I').values()].map((p) => p[2])));
console.log('II', run('II').size);

timer.stop();
