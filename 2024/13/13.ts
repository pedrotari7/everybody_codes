import { start } from 'repl';
import { getCharMatrixFromFile, int10, MapS, timer } from '../../utilities';

timer.start();

const data = getCharMatrixFromFile(13, 'I', '');

const info = data.reduce(
    (acc, row, y) => {
        row.forEach((c, x) => {
            if (c === 'S') {
                acc.start = [x, y];
                acc.levels.set([x, y], 0);
            } else if (c === 'E') {
                acc.end = [x, y];
                acc.levels.set([x, y], 0);
            } else if (c.match(/[0-9]/)) {
                acc.levels.set([x, y], int10(c));
                return;
            }
        });
        return acc;
    },
    { levels: new MapS<[number, number], number>(), start: [0, 0] as [number, number], end: [0, 0] as [number, number] }
);

console.log('info', info);

console.log('levels.size', info.levels.size);

let minDist = Infinity;

const Q = [{ pos: [...info.start], dist: 0, level: 0, levels: new MapS(info.levels, true) }];

console.log('info.levels.get(info.start)', info.levels.get([1, 2]));

while (Q.length) {
    const { pos, dist, level, levels } = Q.pop()!;

    if (pos[0] === info.end[0] && pos[1] === info.end[1]) {
        minDist = Math.min(minDist, dist);
        continue;
    }

    // console.log('pos', pos);

    for (const [dx, dy] of [
        [0, 1],
        [0, -1],
        [1, 0],
        [-1, 0],
    ]) {
        const newPos = [pos[0] + dx, pos[1] + dy];

        // console.log('levels.size', levels.size);

        if (!levels.has(newPos)) continue;

        const currentLevel = level;
        const nextLevel = levels.get(newPos);
        // console.log('currentLevel,nextLevel', currentLevel, nextLevel);

        const newLevels = new MapS(levels, true);
        newLevels.delete(pos);

        if (currentLevel === nextLevel) {
            Q.push({ pos: newPos, dist: dist + 1, level: currentLevel, levels: newLevels });
            continue;
        }

        const moveLevel = (a: number, b: number) => {
            return Math.min(Math.abs(b - a), Math.abs(b + 10 - a));
        };

        // Lower level
        {
            newLevels.set(newPos, nextLevel);
            Q.push({
                pos: newPos,
                dist: dist + moveLevel(currentLevel, nextLevel) + 1,
                level: currentLevel,
                levels: newLevels,
            });
        }

        // Higher level
        {
            Q.push({
                pos: newPos,
                dist: dist + moveLevel(currentLevel, nextLevel) + 1,
                level: nextLevel,
                levels: newLevels,
            });
        }
    }

    if (dist >= minDist) continue;
}

console.log('I', minDist);

timer.stop();
