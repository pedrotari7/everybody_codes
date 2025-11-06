import { getDataFromFile, getSplittedDataFromFile, max, min, sum, timer } from '../../utilities';

timer.start();

const getConversion = (part: string) =>
    getSplittedDataFromFile(11, part).reduce((a, x) => {
        const [parent, child] = x.split(':');
        return a.set(parent, child.split(','));
    }, new Map<string, string[]>());

const run = (conversion: Map<string, string[]>, start: string, n: number) => {
    let population = new Map<string, number>([[start, 1]]);

    for (let i = 0; i < n; i++) {
        let newPopulation = new Map<string, number>();
        for (const [node] of population.entries()) {
            for (const child of conversion.get(node)!) {
                newPopulation.set(child, (newPopulation.get(child) || 0) + (population.get(node) || 0));
            }
        }
        population = newPopulation;
    }

    return sum([...population.values()]);
};

console.log('I', run(getConversion('I'), 'A', 4));
console.log('II', run(getConversion('II'), 'Z', 10));

const conversion = getConversion('III');

const populations = [...conversion.keys()].map((x) => run(conversion, x, 20));

console.log('III', max(populations) - min(populations));

timer.stop();
