import { timer, getSplittedDataFromFile, int10 } from '../../utilities';

timer.start();

type Spine = { left?: number; right?: number; value: number };

const score = (fishbone: Spine[]): number => int10(fishbone.map((s) => String(s.value)).join(''));

const quality = (a: Info, b: Info): number => score(b.fishbone!) - score(a.fishbone!);

const buildFishbone = (info: Info) => {
    const { digits } = info;
    const fishbone: Spine[] = [];
    for (const value of digits) {
        outer: {
            for (let i = 0; i < fishbone.length; i++) {
                if (value < fishbone[i].value && !fishbone[i].left) {
                    fishbone[i].left = value;
                    break outer;
                } else if (value > fishbone[i].value && !fishbone[i].right) {
                    fishbone[i].right = value;
                    break outer;
                }
            }
            fishbone.push({ value });
        }
    }
    return { ...info, fishbone };
};

interface Info {
    id: number;
    digits: number[];
    fishbone?: Spine[];
    score?: number;
}

const getData = (part: string) =>
    getSplittedDataFromFile(5, part)
        .map((x) => x.split(':'))
        .reduce<Info[]>((acc, [id, digits]) => {
            acc.push({ id: int10(id), digits: digits.split(',').map(int10) });
            return acc;
        }, []);

const partI = () => score(buildFishbone(getData('I')[0]).fishbone);

const partII = () => {
    const ordered = getData('II').map(buildFishbone).toSorted(quality);
    return Math.abs(score(ordered.at(-1)!.fishbone!) - score(ordered.at(0)!.fishbone!));
};

const levelScore = (f: Spine) => int10([f.left, f.value, f.right].filter(Boolean).map(Number).join(''));

const partIII = () => {
    return getData('III')
        .map(buildFishbone)
        .toSorted((a: Info, b: Info) => {
            const q = quality(a, b);
            if (q !== 0) {
                return q;
            }

            for (let i = 0; i < a.fishbone!.length; i++) {
                const aScore = levelScore(a.fishbone![i]);
                const bScore = levelScore(b.fishbone![i]);
                if (aScore === bScore) {
                    continue;
                }
                return bScore - aScore;
            }

            return b.id - a.id;
        })
        .reduce((acc, info, idx) => acc + info.id * (idx + 1), 0);
};

console.log(partI());
console.log(partII());
console.log(partIII());

timer.stop();
