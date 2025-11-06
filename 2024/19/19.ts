import { get } from 'http';
import { getSplittedDataFromFile, timer } from '../../utilities';

timer.start();

// LR

// >-IN-
// -----
// W---<

const decrypt = (part: string, rounds: number) => {
    const data = getSplittedDataFromFile(19, part, '\n\n');

    const operations = function* () {
        const ops = data[0].split('');
        let i = 0;
        while (true) {
            yield ops[i % ops.length];
            i++;
        }
    };

    const grid = data[1].split('\n').map((row) => row.split(''));

    const print = () => console.log(grid.map((row) => row.join('')).join('\n') + '\n');

    const getMessage = () => {
        let message = '';
        let record = false;
        for (let y = 0; y < grid.length; y++) {
            for (let x = 0; x < grid[y].length; x++) {
                if (grid[y][x] === '>') {
                    record = true;
                    continue;
                }
                if (grid[y][x] === '<') {
                    return message;
                }
                if (record) {
                    message += grid[y][x];
                }
            }
        }
        return message;
    };

    const rotate = (x: number, y: number, op: string) => {
        const neighbors_with_dig = [
            [y - 1, x - 1],
            [y - 1, x],
            [y - 1, x + 1],
            [y, x + 1],
            [y + 1, x + 1],
            [y + 1, x],
            [y + 1, x - 1],
            [y, x - 1],
        ];

        const values = neighbors_with_dig.map(([y, x]) => grid[y][x]);

        const newValues =
            op === 'R' ? [values[values.length - 1], ...values.slice(0, -1)] : [...values.slice(1), values[0]];

        for (const [y, x] of neighbors_with_dig) {
            grid[y][x] = newValues.shift()!;
        }
    };

    for (let i = 0; i < rounds; i++) {
        if (i % 1 === 0) {
            console.log(i);

            print();
        }
        const ops = operations();
        for (let y = 1; y < grid.length - 1; y++) {
            for (let x = 1; x < grid[y].length - 1; x++) {
                const op = ops.next().value;
                rotate(x, y, op);
            }
        }
    }
    print();
    return getMessage();
};

console.log('I', decrypt('I', 1));
console.log('II', decrypt('II', 200));
// console.log('III', decrypt('III', 1048576000));

timer.stop();
