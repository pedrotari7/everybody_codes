import { timer, getIntArrayFromFile, sum, max, counter, sortAsc } from '../../utilities';

timer.start();

const getData = (part: string) => getIntArrayFromFile(3, part, ',');

const partI = () => sum([...new Set(getData('I'))]);

const partII = () => sum(sortAsc([...new Set(getData('II'))]).slice(0, 20));

const partIII = () => max([...counter(getData('III')).values()]);

console.log('I', partI());
console.log('II', partII());
console.log('III', partIII());

timer.stop();
