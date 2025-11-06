import { timer, getDataFromFile, sum } from '../../utilities';

timer.start();

const potions = { A: 0, B: 1, C: 3, D: 5, x: 0 };

const count = (input: string, n: number) => {
    const result: number[] = [];

    for (let i = 0; i < input.length; i += n) {
        const group = input
            .slice(i, i + n)
            .split('')
            .filter((potion) => potion !== 'x');

        const extra = group.length === 3 ? 6 : group.length === 2 ? 2 : 0;
        result.push(sum(group.map((potion) => potions[potion])) + extra);
    }

    return sum(result);
};

console.log('I', count(getDataFromFile(1, 'I'), 1));
console.log('II', count(getDataFromFile(1, 'II'), 2));
console.log('III', count(getDataFromFile(1, 'III'), 3));

timer.stop();
