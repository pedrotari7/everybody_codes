import { getIntArrayFromFile, median, min, timer } from '../../utilities';

timer.start();

const count = (part: string, target: 'bottom' | 'median') => {
    const nails = getIntArrayFromFile(4, part);

    let goal: number = 0;
    if (target === 'bottom') goal = min(nails);
    if (target === 'median') goal = median(nails);

    console.log('goal', goal);

    return nails.reduce((a, c) => a + Math.abs(c - goal), 0);
};

console.log('I', count('I', 'bottom'));
console.log('II', count('II', 'bottom'));
console.log('III', count('III', 'median'));

timer.stop();
