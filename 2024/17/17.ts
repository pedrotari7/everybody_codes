import { getArrayLimits, getPointArrayFromMatrix, manhattan, SetS, timer } from '../../utilities';

timer.start();

const print = (a: Map<number, [number, number]>) => {
    const limits = getArrayLimits([...a.values()]);

    for (let y = limits.rmin; y <= limits.rmax; y++) {
        for (let x = limits.cmin; x <= limits.cmax; x++) {
            let found = false;
            for (const i of a.keys()) {
                const [aX, aY] = a.get(i)!;
                if (aX === x && aY === y) {
                    found = true;
                    process.stdout.write(`${i}`.padEnd(3, ' '));
                    break;
                }
            }
            if (!found) {
                process.stdout.write('.   ');
            }
        }
        process.stdout.write('\n');
    }
};

const run = (part: string) => {
    const land = getPointArrayFromMatrix(17, part, (c) => c === '*', '').reduce(
        (a, s, i) => a.set(i + 1, s),
        new Map<number, [number, number]>()
    );

    print(land);

    let best = Infinity;

    const Q = [{ cost: 0, connections: new SetS<[number, number]>() }];

    while (Q.length) {
        const { cost, connections } = Q.pop()!;

        console.log('cost, connections', cost, JSON.stringify([...connections.values()]));

        if (cost >= best) continue;

        if (new Set(connections.values()).size === land.size - 1) {
            best = Math.min(best, cost);
            console.log('best', best, JSON.stringify([...connections.values()]));
            continue;
        }

        const unvisited = new Set(
            [...land.keys()].filter((k) => ![...connections.values()].some((con) => con.includes(k)))
        );

        for (const toVisit of unvisited) {
            let cons: [number, number][] = [];
            for (const other of land.keys()) {
                if (toVisit === other) {
                    continue;
                }
                if (connections.has([other, toVisit].sort() as [number, number])) {
                    continue;
                }
                cons.push([
                    other,
                    manhattan(land.get(toVisit)![0], land.get(toVisit)![1], land.get(other)![0], land.get(other)![1]),
                ]);
            }

            const [other, conCost] = cons.sort((a, b) => a[1] - b[1])[0];

            const newConnections = new SetS(connections.values());
            newConnections.add([other, toVisit].sort() as [number, number]);

            Q.push({ cost: cost + conCost, connections: newConnections });
        }
    }

    return best + land.size;
};

console.log('I', run('I'));

timer.stop();
