import { timer, getIntArrayFromFile, sum, max, counter, sortAsc } from '../../utilities';

timer.start();

const getData = (part: string) => getIntArrayFromFile(3, part, ',');

console.log('I', sum([...new Set(getData('I'))]));
console.log('II', sum(sortAsc([...new Set(getData('II'))]).slice(0, 20)));
console.log('III', max([...counter(getData('III')).values()]));

timer.stop();
