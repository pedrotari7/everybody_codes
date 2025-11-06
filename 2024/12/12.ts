import { getCharMatrixFromFile, timer } from '../../utilities';

timer.start();

const data = getCharMatrixFromFile(12, 'I', '');

const info = data.reduce(
    (acc, row, y) => {
        row.forEach((c, x) => {
            if (c === 'T') {
                acc.targets.push([x, data.length - y - 1]);
                return;
            }
            if (c.match(/[A-Z]/)) {
                acc.segments.set(c, [x, data.length - y - 1]);
                return;
            }
        });
        return acc;
    },
    { segments: new Map<string, number[]>(), targets: [] as [number, number][] }
);

const simulate = (segments: Map<string, number[]>, targets: [number, number][]) => {};

console.log('info', info);

timer.stop();
