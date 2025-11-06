import { getSplittedDataFromFile, timer } from '../../utilities';

timer.start();

const actions = { '+': 1, '-': -1, '=': 0 };

const run = (part: string) => {
    const n = 10;
    const devices = getSplittedDataFromFile(7, part)
        .map((r) => r.split(':'))
        .map<[string, string[]]>(([parent, children]) => [parent, children.split(',')]);
    console.log('devices', devices);

    const essences = devices.map<[number, string]>(([device, plan]) => {
        let power = 10;
        let acc = 0;
        for (let i = 0; i < n; i++) {
            const action = plan[i % plan.length];
            power += actions[action];
            acc += power;
        }
        return [acc, device];
    });

    return essences;
};

const run2 = (part: string) => {
    const n = 10;
    // const track = '+===' + '+' + '=+=-+'.split('').reverse().join('') + '-' + 'S';
    // const track =
    //   '-=++=-==++=++=-=+=-=+=+=--=-=++=-==++=-+=-=+=-=+=+=++=-+==++=++=-=-=--' +
    //   '-=++==-' +
    //   '--==++++==+=+++-=+=-=+=-+-=+-=+-=+=-=+=--=+++=++=+++==++==--=+=++==+++-'.split('').reverse().join('') +
    //   '-=+=+=-' +
    //   'S';
    const track =
        '-=++=-==++=++=-=+=-=+=+=--=-=++=-==++=-+=-=+=-=+=+=++=-+==++=++=-=-=---=++==--+++==++=+=--==++==+++=++=+++=--=+=-=+=-+=-+=-+-=+=-=+=-+++=+==++++==---=+=+=-=';

    const devices = getSplittedDataFromFile(7, part)
        .map((r) => r.split(':'))
        .map<[string, string[]]>(([parent, children]) => [parent, children.split(',')]);

    const essences = devices.map<[number, string, number]>(([device, plan]) => {
        let power = 10;
        let acc = 0;
        for (let i = 0; i < n; i++) {
            for (let i = 0; i < track.length; i++) {
                let delta = 0;
                if (['+', '-'].includes(track[i])) {
                    delta = actions[track[i]];
                } else {
                    delta = actions[plan[i % plan.length]];
                }

                power += delta;
                acc += power;
            }
        }
        return [acc, device, power];
    });

    console.log(' essences', essences);
    return essences;
};

console.log(
    'I',
    run('I')
        .sort((a, b) => b[0] - a[0])
        .map((v) => v[1])
        .join('')
);

console.log(
    'II',
    run2('II')
        .sort((a, b) => b[0] - a[0])
        .map((v) => v[1])
        .join('')
);

timer.stop();
