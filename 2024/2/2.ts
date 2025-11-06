import { timer, getDataFromFile, sum } from '../../utilities';

timer.start();

const parse = (day: number, part: string) => {
    const data = getDataFromFile(day, part)
        .split('\n')
        .filter((x) => x);

    console.log('data', data);
    const words = data[0].split('WORDS:')[1].split(',');
    const text = data.splice(1);

    return { words, text };
};

{
    const { words, text } = parse(2, 'I');

    const count = (text: string, words: string[]) => {
        let result = 0;

        for (const word of words) {
            const regex = new RegExp(`${word}`, 'g');

            const matches = text.match(regex) || [];

            result += matches.length;
        }

        return result;
    };

    console.log('I', count(text[0], words));
}

{
    const { words, text } = parse(2, 'II');
    console.log('text', text);

    const count = (text: string, words: string[]) => {
        let result = 0;

        for (let i = 0; i < text.length; i++) {
            for (const word of words) {
                if (text.slice(i, i + word.length) === word) {
                    result++;
                    break;
                }
            }
        }
    };

    console.log(
        'II',
        text.map((t) => count(t, words))
    );
}

timer.stop();
