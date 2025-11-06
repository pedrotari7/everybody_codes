import { getSplittedDataFromFile, int10, lcm, MapS, SetS, sum, timer } from '../../utilities';

timer.start();

const firstRow = (wheels: CatList[]) => wheels.map((w) => w.cats[w.head]);

const countCoins = (wheels: CatList[]) => {
    const line = firstRow(wheels);

    const jointCounts = line.reduce(
        (acc, { count }) => {
            Object.entries(count).forEach(([k, v]) => {
                acc[k] = acc[k] ? acc[k] + v : v;
            });
            return acc;
        },
        {} as Record<string, number>
    );

    return sum(
        Object.values(jointCounts)
            .filter((v) => v > 2)
            .map((v) => v - 2)
    );
};

const rotate = (wheels: CatList[], turns: number[], runs: number) => {
    let coins = 0;

    const state = new SetS<number[]>();

    for (let i = 0; i < runs; i++) {
        for (let j = 0; j < turns.length; j++) {
            wheels[j].head = (wheels[j].head + turns[j]) % wheels[j].cats.length;
        }

        const k = wheels.map((w) => w.head);

        coins += countCoins(wheels);
        if (state.has(k)) {
            return { wheels, coins, cycle: i + 1 };
        }
        state.add(k);
    }

    return { wheels, coins, cycle: null };
};

const run = (wheels: CatList[], turns: number[], target: number) => {
    let { coins, wheels: cycle_wheels, cycle } = rotate(wheels, turns, target);

    console.log('cycle', cycle, coins, Math.floor(target / cycle!));

    if (cycle === null) {
        return { wheels: cycle_wheels, coins };
    }

    let { wheels: newWheels, coins: newCoins } = rotate(cycle_wheels, turns, target % cycle);

    console.log('newCoins', newCoins);

    return { wheels: newWheels, coins: Math.floor(target / cycle) * coins + newCoins };
};

type Cat = {
    cat: string;
    count: Record<string, number>;
};

type CatList = {
    cats: Cat[];
    head: number;
};

const find = (part: string, target: number) => {
    const data = getSplittedDataFromFile(16, part, '\n\n');

    const turns = data[0].split(',').map(int10);

    const wheels = data[1].split('\n').reduce<CatList[]>((acc, line) => {
        const cats = line.replace('   ', 'xxx').split(' ');

        for (let i = 0; i < turns.length; i++) {
            if (cats[i] && cats[i] !== 'xxx') {
                if (!acc[i]) acc[i] = { cats: [], head: 0 };

                const s = cats[i].split('');

                acc[i].cats.push(
                    [s[0], s[2]].reduce<Cat>(
                        (a, v) => ({ ...a, count: { ...a.count, [v]: a.count[v] ? a.count[v] + 1 : 1 } }),
                        {
                            count: {},
                            cat: cats[i],
                        }
                    )
                );
            }
        }
        return acc;
    }, []);

    return run(wheels, turns, target);
};

console.log(
    'I',
    firstRow(find('I', 100).wheels)
        .map((v) => v.cat)
        .join(' ')
);

console.log('II', find('II', 202420242024).coins);

// 110422837160
// 110422837159
// 110430251819

timer.stop();
