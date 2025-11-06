import { timer, getDataFromFile, int10 } from '../../utilities';

timer.start();

const getData = (part: string) => {
    const data = getDataFromFile(1, part).split('\n\n');
    const names = data[0].split(',');
    const instructions = data[1]
        .split(',')
        .map((instruction) => instruction.split(''))
        .map(([direction, ...steps]) => (direction === 'L' ? -int10(steps.join('')) : int10(steps.join(''))));
    return { names, instructions };
};

const swap = (names: string[], pos: number, next: number) => {
    const temp = names[0];
    names[0] = names.at(next)!;
    names.splice(next, 1, temp);
    return 0;
};

const run = (part: string, fun: (pos: number, steps: number, names: string[]) => number) => {
    const { names, instructions } = getData(part);
    return names.at(instructions.reduce((pos, steps) => fun(pos, steps, names), 0));
};

const partI = () => run('I', (pos, steps, names) => Math.min(names.length - 1, Math.max(0, pos + steps)));

const partII = () => run('II', (pos, steps, names) => (pos + steps) % names.length);

const partIII = () =>
    run('III', (pos, steps, names) => {
        const next = (pos + steps) % names.length;
        swap(names, 0, next);
        return 0;
    });

console.log('I', partI());
console.log('II', partII());
console.log('III', partIII());
timer.stop();
