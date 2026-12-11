import data from './day9_input.js';
// import data from './day9_sample.js';
// const lines = data().split('\n');
const M = data()
    .split('\n')
    .map((l) => [...l]);

const U = '.F7|';
const D = '.LJ|';
const L = '.FL-';
const R = '.7J-';
const C = {
    '|': { U, D, L: '.#7J|', R: '.#FL|' },
    '-': { L, R, U: '.#LJ-', D: '.#F7-' },
    7: { L, D, U: '.#LJ-', R: '.#FL|' },
    F: { D, R, U: '.#LJ-', L: '.#7J|' },
    J: { U, L, R: '.#FL|', D: '.#F7-' },
    L: { U, R, L: '.#7J|', D: '.#F7-' }
};

const possibleTiles = (M, r, c) => {
    const U = M[r - 1]?.[c] ?? '#';
    const D = M[r + 1]?.[c] ?? '#';
    const L = M[r][c - 1] ?? '#';
    const R = M[r][c + 1] ?? '#';
    const ns = { U, D, L, R };
    return Object.entries(C).filter(([_T, cond]) => {
        return Object.entries(cond).every(([d, tiles]) => {
            return tiles.includes(ns[d]);
        });
    });
};

const deduce = (_M) => {
    const M = _M.map((row) => [...row]);
    let count = 0;
    M.forEach((row, r) => {
        row.forEach((p, c) => {
            if (p !== '.') return;
            const tiles = possibleTiles(M, r, c);
            if (tiles.length === 1) {
                M[r][c] = tiles[0][0];
                count++;
            }
        });
    });
    if (count === 0) return M;
    return deduce(M);
};

// console.log(NM.map((l) => l.join('')).join('\n'));
// console.log(NM);
// const test = `F-7
// |#|
// L-Jr`
//     .split('\n')
//     .map((l) => [...l]);

const calTime = (NM) => {
    const T = { '|': 2, '-': 3, F: 5, 7: 7, L: 11, J: 13 };
    let sum = 0;
    NM.forEach((row, r) => {
        row.forEach((p, c) => {
            if (T[p]) sum += (1 + r + c * 1000) * T[p];
        });
    });
    return sum;
};
// console.log(calTime(test));
console.log('A', calTime(deduce(M)));
