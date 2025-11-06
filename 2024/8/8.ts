import { get } from 'http';
import { getDataFromFile, int10, timer } from '../../utilities';

timer.start();

const calc = (blocks: number) => {
    const n = Math.ceil(Math.sqrt(blocks));
    const missing = n * n - blocks;
    const size = 2 * n - 1;
    return missing * size;
};

const build = (priests: number) => {
    const acolytes = 1111;
    const blocks = 20240000;
    // const acolytes = 5;
    // const blocks = 50;

    let n = 1;
    let total = 1;
    let prev = 1;

    while (total < blocks) {
        n += 2;
        const thickness = (prev * priests) % acolytes;
        total += thickness * n;
        prev = thickness;
    }
    return (total - blocks) * n;
};

console.log('I', calc(int10(getDataFromFile(8, 'I'))));
console.log('II', build(int10(getDataFromFile(8, 'II'))));

timer.stop();
