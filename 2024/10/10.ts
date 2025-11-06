import { getCharMatrixFromFile, getDataFromFile, timer } from '../../utilities';

timer.start();

const getWord = (grid: string[][]) => {
    const empty: [number, number][] = [];

    for (const [r, row] of grid.entries()) {
        for (const [c, cell] of row.entries()) {
            if (cell === '.') {
                empty.push([r, c]);
            }
        }
    }

    const getSymbol = (r: number, c: number) => {
        const row = grid[r];
        const column = grid.map((row) => row[c]);
        const elements = [...row, ...column].filter((c) => c !== '.' && c !== '*');
        return elements.filter((item, index) => elements.indexOf(item) !== index).pop()!;
    };

    return empty.map(([r, c]) => getSymbol(r, c)).join('');
};

console.log('I', getWord(getCharMatrixFromFile(10, 'I', '')));

const getPower = (word: string) => {
    const base = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    return word.split('').reduce((acc, char, index) => {
        return acc + (base.indexOf(char) + 1) * (index + 1);
    }, 0);
};

const grid = getDataFromFile(10, 'II');

const rSize = (grid.split('\n').length + 1) / 9;
const cSize = (grid.split('\n')[0].length + 1) / 9;
console.log(grid);

let power = 0;

for (let r = 0; r < rSize; r++) {
    for (let c = 0; c < cSize; c++) {
        const subGrid = grid
            .split('\n')
            .slice(r * 9, r * 9 + 9)
            .map((row) => row.slice(c * 9, c * 9 + 9).split(''));

        const word = getWord(subGrid);
        power += getPower(word);
    }
}

console.log('II', power);

timer.stop();
