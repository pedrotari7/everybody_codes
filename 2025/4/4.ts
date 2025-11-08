import { timer, getIntArrayFromFile, getDataFromFile } from '../../utilities';

timer.start();

const getData = (part: string) => getIntArrayFromFile(4, part);

const partI = () => {
    const data = getData('I');
    return Math.trunc((2025 * data[0]) / data.at(-1)!);
};

const partII = () => {
    const data = getData('II');
    const turns = 10000000000000 / (data[0] / data.at(-1)!);
    return Math.trunc(turns) + +(turns % 1 > 0);
};

const partIII = () => {
    const raw = getDataFromFile(4, 'III').trim().split('\n');

    const first = Number(raw[0]);
    const pairs = raw.slice(1, -1).map((line) => line.split('|').map(Number));
    const last = Number(raw.at(-1)!);
    const points = [first, ...pairs.flat(), last];

    const turns = points.reduce((a, c, idx) => {
        if (idx % 2 === 0) {
            return a * c;
        } else {
            return a / c;
        }
    }, 1);

    return Math.trunc(turns * 100);
};

console.log('I', partI());
console.log('II', partII());
console.log('III', partIII());
timer.stop();

// ((((10 / 7) * 14) / 8) * 16) / 6;
