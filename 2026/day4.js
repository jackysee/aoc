import data from './day4_input.js';
// import data from './day4_sample.js';
const lines = data().split('\n');

const canPrint = (input, _ins) => {
    const ins = [..._ins];
    for (let i = 0; i < input.length; i++) {
        const pi = i % ins.length;
        const p = ins[pi];
        const c = input[i];
        if (c === '?' || p === c) continue;
        if (p === '?') {
            ins[pi] = c;
            continue;
        }
        return false;
    }
    return true;
};

const findIns = (input) => {
    for (let i = 1; i < input.length; i++) {
        const pattern = input.slice(0, i);
        if (canPrint(input, pattern)) {
            return pattern;
        }
    }
    return input;
};

console.log(
    'A',
    lines.reduce((a, c) => a + findIns(c).length, 0)
);
console.log('B', findIns(lines.join('')).length);

console.log('----my modoulus----');
const findN = (input) => {
    for (let i = 1; i < input.length; i++) {
        const chunks = input.match(new RegExp(`.{1,${i}}`, 'gs')) || [];
        const indexes = Array.from({ length: i }, (_, i) => i);
        if (
            indexes.every((i) => {
                return (
                    new Set(
                        chunks.map((c) => c[i]).filter((c) => c && c !== '?')
                    ).size <= 1
                );
            })
        ) {
            return i;
        }
    }
    return input.length;
};

// console.log(findN('o??v???y'));
console.log(
    'A',
    lines.reduce((a, c) => a + findN(c), 0)
);
console.log('B', findN(lines.join('')));
