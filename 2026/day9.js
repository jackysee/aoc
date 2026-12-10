import data from './day9_input.js';
// import data from './day9_sample.js';
// const lines = data().split('\n');
const M = data()
    .split('\n')
    .map((l) => [...l]);
console.log(M);

const C = {
    up: ['|', '7', 'F'],
    down: ['|', 'J', 'L'],
    left: ['F', '-', 'L'],
    right: ['7', '-', 'J']
};
const isEmpty = (...tiles) => {
    return tiles.every((t) => t === '#' || t === undefined);
};

const deduce = (_M) => {
    const M = _M.map((row) => [...row]);
    let count = 0;
    M.forEach((row, r) => {
        row.forEach((p, c) => {
            if (p !== '.') return;
            const up = C.up.includes(M[r - 1]?.[c]);
            const down = C.down.includes(M[r + 1]?.[c]);
            const left = C.left.includes(M[r][c - 1]);
            const right = C.right.includes(M[r][c + 1]);
            if (isEmpty(up, down)) M[r][c] = '-';
            if (isEmpty(up, left)) M[r][c] = 'F';
            if (isEmpty(up, right)) M[r][c] = '7';
            if (isEmpty(left, right)) M[r][c] = '|';
            if (isEmpty(down, left)) M[r][c] = 'L';
            if (isEmpty(down, right)) M[r][c] = 'J';
            if (up && down) M[r][c] = '|';
            if (up && left) M[r][c] = 'J';
            if (up && right) M[r][c] = 'L';
            if (left && right) M[r][c] = '-';
            if (left && down) M[r][c] = 'F';
            if (right && down) M[r][c] = '7';
            if (p !== M[r][c]) count++;
        });
    });
    return [M, count];
};

let NM = M.map((row) => [...row]);
while (true) {
    const [_M, c] = deduce(NM);
    if (c === 0) break;
    NM = _M;
}
// console.log(NM);

const T = {
    '|': 2,
    '-': 3,
    F: 5,
    7: 7,
    L: 11,
    J: 13
};
let sum = 0;
NM.forEach((row, r) => {
    row.forEach((p, c) => {
        if (T[p]) sum += (1 + r + c * 1000) * T[p];
    });
});
console.log(sum);
