import { dirs, dirs_no_diag, getPointArrayFromMatrix, MapS, timer } from '../../utilities';

timer.start();

const count = (part: string, directions: [number, number][]) => {
    const land = getPointArrayFromMatrix(3, part, (c) => c === '#', '');

    let map = land.reduce((a, p) => a.set(p, 1), new MapS<[number, number], number>());

    let changes = true;
    let result = map.size;

    while (changes) {
        changes = false;
        const newMap = new MapS(map, true);

        for (const point of land) {
            if (directions.every(([dx, dy]) => map.get(point) === map.get([point[0] + dx, point[1] + dy]))) {
                newMap.set(point, map.get(point) + 1);
                result += 1;
                changes = true;
            }
        }

        map = newMap;
    }
    return result;
};

console.log('I', count('I', Object.values(dirs_no_diag)));
console.log('II', count('II', Object.values(dirs_no_diag)));
console.log('III', count('III', Object.values(dirs)));

timer.stop();
