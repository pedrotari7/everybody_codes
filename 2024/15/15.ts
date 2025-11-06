import {
    getCharMatrixFromFile,
    combinations,
    SetS,
    timer,
    perm,
    product,
    permNoRepeat,
    min,
    MapS,
} from '../../utilities';

timer.start();

type Info = {
    map: SetS<[number, number]>;
    start: [number, number] | null;
    herbs: Map<string, SetS<[number, number]>>;
};

const getInfo = (part: string) => {
    const data = getCharMatrixFromFile(15, part, '');

    const info = data.reduce<Info>(
        (acc, row, y) => {
            row.forEach((c, x) => {
                if (c.match(/[A-Z]/)) {
                    if (!acc.herbs.has(c)) {
                        acc.herbs.set(c, new SetS());
                    }
                    acc.herbs.get(c)!.add([x, y]);
                    acc.map.add([x, y]);
                } else if (c === '.') {
                    if (acc.start === null) acc.start = [x, y];
                    acc.map.add([x, y]);
                }
            });
            return acc;
        },
        { map: new SetS(), start: null, herbs: new Map() }
    );

    return info;
};

const run = (info: Info, start: [number, number], target: [number, number]) => {
    const Q = [{ pos: start, dist: 0, visited: new SetS() }];

    // console.log('start, target, current, limit', start, target, current, limit);

    while (Q.length) {
        const { pos, dist, visited } = Q.shift()!;

        if (pos[0] === target[0] && pos[1] === target[1]) {
            return dist;
        }

        for (const [dx, dy] of [
            [0, 1],
            [0, -1],
            [1, 0],
            [-1, 0],
        ]) {
            const newPos: [number, number] = [pos[0] + dx, pos[1] + dy];

            if (!info.map.has(newPos) || visited.has(newPos)) continue;

            visited.add(newPos);
            Q.push({ pos: newPos, dist: dist + 1, visited });
        }
    }
    return Infinity;
};

const getCost = (info: Info) => {
    const costs: MapS<[number, number], MapS<[number, number], number>> = new MapS();

    const herbs: [string, [number, number]][] = [...info.herbs.keys()].flatMap((h) =>
        [...info.herbs.get(h)!.values()].map((v) => [h, v])
    );

    herbs.unshift(['entrance', info.start!]);

    console.log('herbs.length', herbs.length);

    for (let i = 0; i < herbs.length; i++) {
        const [herb, pos] = herbs[i];
        if (!costs.has(pos)) {
            costs.set(pos, new MapS());
        }

        console.log(pos, (i / herbs.length) * 100);

        for (let j = i + 1; j < herbs.length; j++) {
            const [herb2, pos2] = herbs[j];

            if (herb2 === herb) continue;

            if (!costs.has(pos2)) {
                costs.set(pos2, new MapS());
            }
            const cost = run(info, pos, pos2);

            costs.get(pos)!.set(pos2, cost);
            costs.get(pos2)!.set(pos, cost);
        }
    }
    return costs;
};

const find = (part: string) => {
    const info = getInfo(part);

    const costs = getCost(info);

    console.log('costs', costs);

    const Q = [{ pos: info.start!, cost: 0, toVisit: [...info.herbs.keys()] }];

    let best = Infinity;

    while (Q.length) {
        const { pos, cost, toVisit } = Q.pop()!;

        // console.log('pos, cost, toVisit', pos, cost, toVisit);

        if (cost >= best) continue;

        if (toVisit.length === 0) {
            const value = cost + costs.get(pos)!.get(info.start!)!;
            best = Math.min(best, value);
            continue;
        }

        for (const next of toVisit) {
            const newToVisit = toVisit.filter((v) => v !== next);

            for (const nextPos of [...info.herbs.get(next)!?.values()]) {
                const newCost = cost + costs.get(pos)!.get(nextPos)!;
                Q.push({ pos: nextPos, cost: newCost, toVisit: newToVisit });
            }
        }
    }

    return best;
};

// console.log('I', find('I'));
console.log('II', find('II'));
// console.log('III', find('III'));

timer.stop();
