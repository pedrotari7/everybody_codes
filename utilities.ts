import { readFileSync } from 'node:fs';

// Timer
export const timer = {
    start: (id = 'Elapsed Time') => console.time(id),
    stop: (id = 'Elapsed Time') => console.timeEnd(id),
};

// Read from file operations
const getFile = (day: number, part: string): string =>
    readFileSync(`${day}.${part}.in`, { encoding: 'utf8', flag: 'r' });

export const getDataFromFile = (day: number, part: string) => getFile(day, part).trimEnd();

export const getSplittedDataFromFile = (day: number, part: string, dele = '\n') =>
    getDataFromFile(day, part).split(dele);

export const getCharMatrixFromFile = (day: number, part: string, dele = '\n') =>
    getSplittedDataFromFile(day, part).map((row: string) => row.split(dele));

export const getIntArrayFromFile = (day: number, part: string, dele = '\n') =>
    getSplittedDataFromFile(day, part, dele).map(int10);

const getNumberMatrixFromFile = (day: number, part: string, func: (s: string) => number, dele = '\n') =>
    getSplittedDataFromFile(day, part).map((row: string) => row.split(dele).map(func));

export const getIntMatrixFromFile = (day: number, part: string, dele = '') =>
    getNumberMatrixFromFile(day, part, int10, dele);

// Array Operations
export const sortDesc = (a: number[]) => a.sort((a, b) => b - a);
export const sortA = (a: number[]) => a.sort((a, b) => a - b);

export const sortAsc = <T>(c: T[], cmp = (a: T, b: T) => (a as unknown as number) - (b as unknown as number)) =>
    c.sort(cmp);

export const counter = <T>(a: T[]) => a.reduce((a, b) => a.set(b, (a.get(b) || 0) + 1), new Map<T, number>());

// Point Array Operations
export const dirs: Record<string, [number, number]> = {
    N: [1, 0],
    NE: [1, 1],
    E: [0, 1],
    SE: [-1, 1],
    S: [-1, 0],
    SW: [-1, -1],
    W: [0, -1],
    NW: [1, -1],
};

export const dirs_no_diag: Record<string, [number, number]> = {
    N: [1, 0],
    E: [0, 1],
    S: [-1, 0],
    W: [0, -1],
};
export const getPointArrayFromMatrix = (day: number, part: string, pred: (c: string) => boolean, dele = '\n') =>
    getCharMatrixFromFile(day, part, dele).reduce<[number, number][]>((a, row, y) => {
        row.forEach((c, x) => {
            if (pred(c)) a.push([x, y]);
        });
        return a;
    }, []);

export type Grid = number[][];

export type RecursiveArray<T> = Array<RecursiveArray<T> | T>;

export const getArrayIndexes = (g: Grid, opts = { rmin: 0, rmax: g.length, cmin: 0, cmax: g[0].length }) =>
    sortAsc([...product([...range(opts.cmin, opts.cmax)], [...range(opts.rmin, opts.rmax)])], (a, b) => a[0] - b[0]);

export const getArrayLimits = (g: Grid) =>
    g.reduce(
        ({ rmin, rmax, cmin, cmax }, point) => {
            rmin = Math.min(rmin, point[0]);
            rmax = Math.max(rmax, point[0]);
            cmin = Math.min(cmin, point[1]);
            cmax = Math.max(cmax, point[1]);
            return { rmin, rmax, cmin, cmax };
        },
        { rmin: Infinity, rmax: -Infinity, cmin: Infinity, cmax: -Infinity }
    );

// Number Operations
export const int10 = (n: string) => parseInt(n);

export const max = (a: number[]) => Math.max(...a);

export const min = (a: number[]) => Math.min(...a);

export const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);

export const gcd = (a: number, b: number): number => (a ? gcd(b % a, a) : b);

export const lcm = (a: number, b: number): number => (a * b) / gcd(a, b);

export const median = (numbers: number[]) => numbers.sort((a, b) => a - b)[Math.floor(numbers.length / 2)];

export const transpose = <T extends any[]>(array: T[]) =>
    array[0].map((_, colIndex) => array.map((row) => row[colIndex]));

// Distances

export const manhattanOrigin = (x: number, y: number) => Math.abs(x) + Math.abs(y);

export const manhattan = (x1: number, y1: number, x2: number, y2: number) => Math.abs(x1 - x2) + Math.abs(y1 - y2);

// Utils

export class MapS<T, K> extends Map {
    constructor(entries?: Iterable<[T, K]> | null | undefined, parse: boolean = false) {
        super();
        for (const [key, value] of entries ?? []) {
            super.set(JSON.stringify(parse ? JSON.parse(key as string) : key), value);
        }
    }

    set = (key: T, value: K) => super.set(JSON.stringify(key), value);
    get = (key: T) => super.get(JSON.stringify(key));
    has = (key: T) => super.has(JSON.stringify(key));
    delete = (key: T) => super.delete(JSON.stringify(key));
}

export class SetS<T extends Object> extends Set {
    constructor(items?: Iterable<T> | null | undefined, parse: boolean = false) {
        super();
        for (const item of items ?? []) {
            super.add(JSON.stringify(parse ? JSON.parse(item as unknown as string) : item));
        }
    }

    add = (value: T) => super.add(JSON.stringify(value));
    has = (value: T) => super.has(JSON.stringify(value));
    delete = (value: T) => super.delete(JSON.stringify(value));
    values = () => {
        return [...super.values()].map((v) => JSON.parse(v)).values();
    };
}

function augmentGenerator<T, M, A extends any[]>(gf: (...a: A) => Generator<T>, m: M & ThisType<Generator<T> & M>) {
    Object.assign(gf.prototype, m);
    return gf as (...a: A) => Generator<T> & M;
}

export const range = augmentGenerator(
    function* (start: number, end?: number) {
        if (end === undefined) {
            end = start;
            start = 0;
        }
        for (let i = start; i < end; i++) {
            yield i;
        }
    },
    {
        map: function <K>(fn: (arg0: number) => K) {
            const acc: K[] = [];
            for (const i of this) {
                acc.push(fn(i));
            }
            return acc;
        },
        reduce: function <T, K>(fn: (acc: K, arg0: number, idx?: number) => K, acc: K) {
            let idx = 0;
            for (const i of this) {
                acc = fn(acc, i, idx);
                idx++;
            }
            return acc;
        },
        filter: function (pred: (arg0: number) => boolean) {
            const arr: number[] = [];
            for (const i of this) {
                if (pred(i)) arr.push(i);
            }
            return arr;
        },
    }
);

// itertools

export const perm = <T>(list: T[], maxLen: number, repeat = true) => {
    const perm = list.map((val) => [val]);
    const generate = (perm: T[][], max: number, currLen: number): T[][] => {
        if (currLen === max) {
            return perm;
        }
        for (let i = 0, len = perm.length; i < len; i++) {
            const currPerm = perm.shift()!;
            for (let k = 0; k < list.length; k++) {
                if (k === i && !repeat) continue;
                perm.push(currPerm.concat(list[k]));
            }
        }
        return generate(perm, max, currLen + 1);
    };
    return generate(perm, maxLen, 1);
};

export const combinations = function* <T>(array: T[], r: number) {
    const n = array.length;

    if (r > n) return;
    const indices = [...range(0, r)];
    yield indices.map((k) => array[k]);
    while (true) {
        let idx = -1;
        for (const i of [...range(0, r)].reverse()) {
            if (indices[i] != i + n - r) {
                idx = i;
                break;
            }
        }
        if (idx === -1) return;
        indices[idx] += 1;
        for (const j of range(idx + 1, r)) {
            indices[j] = indices[j - 1] + 1;
        }
        yield indices.map((k) => array[k]);
    }
};

export const product = function* <T>(...pools: T[][]) {
    let i = 0;
    const indexes = new Array(pools.length).fill(0);
    const result = indexes.map((x, i) => pools[i][x]);
    indexes[0] = -1;
    while (i < indexes.length) {
        if (indexes[i] < pools[i].length - 1) {
            indexes[i]++;
            result[i] = pools[i][indexes[i]];
            i = 0;
            yield result.slice();
        } else {
            indexes[i] = 0;
            result[i] = pools[i][0];
            i++;
        }
    }
};

export const permNoRepeat = <T>(array: T[], length: number) => {
    const perms: T[][] = [];

    const Q = array.map((el) => ({
        perm: [el],
        rest: array.filter((x) => x !== el),
    }));

    while (Q.length) {
        const { perm, rest } = Q.shift()!;
        if (perm.length === length) {
            perms.push(perm);
            continue;
        }
        for (const el of rest) {
            Q.push({ perm: perm.concat(el), rest: rest.filter((x) => x !== el) });
        }
    }

    return perms;
};
