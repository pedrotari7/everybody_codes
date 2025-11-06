import { getIntArrayFromFile, max, min, range, sum, timer } from '../../utilities';

timer.start();

const run = (part: string, stamps: number[], split = false) => {
    const balls = getIntArrayFromFile(9, part);
    const maxBrightness = split ? Math.floor((max(balls) + 100) / 2) + 1 : max(balls) + 1;

    const m = range(1, maxBrightness).reduce((a, c) => a.set(c, 2 * maxBrightness), new Map<number, number>([[0, 0]]));

    for (const stamp of stamps) {
        for (const brightness of range(stamp, maxBrightness)) {
            m.set(brightness, Math.min(m.get(brightness)!, m.get(brightness - stamp)! + 1));
        }
    }
    if (split) return sum(balls.map((ball) => pairs(ball, m, 100)));

    return sum(balls.map((ball) => m.get(ball)!));
};

const pairs = (target: number, cache: Map<number, number>, limit = 100) => {
    const minBrightness = Math.floor((target - limit) / 2);
    const maxBrightness = target - minBrightness;

    return min(
        range(minBrightness, maxBrightness)
            .filter((brightness) => Math.abs(2 * brightness - target) <= limit)
            .map((brightness) => cache.get(brightness)! + cache.get(target - brightness)!)
    );
};

console.log('I', run('I', [1, 3, 5, 10]));
console.log('II', run('II', [1, 3, 5, 10, 15, 16, 20, 24, 25, 30]));
console.log('III', run('III', [1, 3, 5, 10, 15, 16, 20, 24, 25, 30, 37, 38, 49, 50, 74, 75, 100, 101], true));

timer.stop();
