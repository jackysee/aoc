import data from './day3_input.js';
// import data from './day3_sample.js';

const P = [];
const M = data()
    .split('\n')
    .map((l, r) =>
        [...l].map((p, c) => {
            if (p === '#') P.push([r, c]);
            return p;
        })
    );

const countSquare = (r, c, rotate = false) => {
    const compare = rotate
        ? ([pr, pc]) => pr >= r && pc > c
        : ([pr, pc]) => pr == r && pc > c;
    return P.filter(compare).filter(([pr, pc]) => {
        const dr = pr - r;
        const dc = pc - c;
        const [r3, c3] = [pr + dc, pc - dr];
        const [r4, c4] = [r3 - dr, c3 - dc];
        return M[r3]?.[c3] === '#' && M[r4]?.[c4] === '#';
    }).length;
};

let A = 0,
    B = 0;
P.forEach((p) => {
    A += countSquare(...p);
    B += countSquare(...p, true);
});
console.log({ A, B });
