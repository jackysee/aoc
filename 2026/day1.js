import data from './day1_input.js';
const F = {};
data()
    .split('\n')
    .forEach((id) => {
        F[id] = F[id] ?? 0;
        F[id] += 1;
    });
const E = Object.entries(F);

console.log(
    'A',
    E.sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .reduce((a, c) => a * +c[0], 1)
);
console.log(
    'B',
    E.sort((a, b) => a[1] - b[1])
        .slice(0, 3)
        .reduce((a, c) => a * +c[0], 1)
);
