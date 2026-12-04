import data from './day4_input.js';
// import data from './day4_sample.js';
const lines = data().split('\n');

const canPrint = (input, _ins) => {
    const ins = _ins.split('');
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
