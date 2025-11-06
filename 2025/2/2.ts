import { timer, getDataFromFile } from '../../utilities';

timer.start();

type Num = [number, number];

const getNumbers = (part: string): Num => {
    return getDataFromFile(2, part).match(/-?\d+/g)?.map(Number) as Num;
};

const add = ([X1, Y1]: Num, [X2, Y2]: Num): Num => [X1 + X2, Y1 + Y2];
const mul = ([X1, Y1]: Num, [X2, Y2]: Num): Num => [X1 * X2 - Y1 * Y2, X1 * Y2 + Y1 * X2];
const div = ([X1, Y1]: Num, [X2, Y2]: Num): Num => [Math.trunc(X1 / X2), Math.trunc(Y1 / Y2)];

const cycle = (A: Num, constant: Num, loop: number) => {
    let result: Num = [0, 0];
    for (let c = 1; c <= loop; c++) {
        result = mul(result, result);
        result = div(result, constant);
        result = add(result, A);
        if (isInvalid(result)) {
            return null;
        }
    }
    return result;
};

const isInvalid = ([X, Y]: Num) => {
    return X > 1_000_000 || Y > 1_000_000 || X < -1_000_000 || Y < -1_000_000;
};

const partI = () => {
    const A = getNumbers('I');
    const result = cycle(A, [10, 10], 3)!;
    return `[${result[0]},${result[1]}]`;
};

const runGrid = (part: string, step: number) => {
    const A = getNumbers(part);
    const Op = add(A, [1000, 1000]);
    let count = 0;

    for (let i = A[0]; i <= Op[0]; i += step) {
        for (let j = A[1]; j <= Op[1]; j += step) {
            const result = cycle([i, j], [100000, 100000], 100);
            if (result) {
                count++;
            }
        }
    }
    return count;
};

console.log('I', partI());
console.log('II', runGrid('II', 10));
console.log('III', runGrid('III', 1));

timer.stop();
