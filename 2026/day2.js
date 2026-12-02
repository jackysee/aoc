import data from './day2_input.js';
// import data from './day2_sample.js';
const pattern = 'roygbv'.split('');
const D = {};
pattern.forEach((c1, i) => {
    D[c1] = {};
    pattern.forEach((c2, j) => {
        D[c1][c2] = j > i ? j - i : 5 - i + j + 1;
    });
});
const line = data();
const dist = (line) =>
    ('r' + line).split('').reduce((a, c, i, arr) => {
        if (i === 0) return a;
        return a + D[arr[i - 1]][c];
    }, 0);
console.log('A', dist(line));

const W = Object.fromEntries(
    [...new Set(line.split(''))]
        .sort((a, b) => D['r'][b] - D['r'][a])
        .map((a, i, arr) => [a, arr.length - i])
);
console.log(
    'B',
    dist(
        line
            .split('')
            .toSorted((a, b) => W[b] - W[a])
            .join('')
    )
);
