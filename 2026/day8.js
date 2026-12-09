import data from './day8_input.js';
// import data from './day8_sample.js';
const lines = data().split('\n');
const seed = lines[0].split(' ')[1];
const start = +lines[1].match(/\d+/)[0];
const len = +lines[2].match(/\d+/)[0];

const findStep = (seed, pos) => {
    let step = 0;
    let len = seed.length;
    while (len < pos) {
        step += 1;
        len += step;
    }
    return step + len - pos;
};

const findChar = (seed, pos) => {
    if (pos <= seed.length) return seed[pos - 1];
    return findChar(seed, findStep(seed, pos));
};

const findPassword = (seed, start, len) => {
    let s = '';
    for (let i = start; i < start + len; i++) {
        s += findChar(seed, i);
    }
    return s;
};

console.log('A', findPassword(seed, start, len));
console.log('B', findPassword(seed, start + 100000000000000, len));
