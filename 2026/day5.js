import data from './day5_input.js';
// import data from './day5_sample.js';
const ops = data().split(' ');
// console.log(ops);

const numOnly = /^\[\d+\]$/;
const press = (input, op) => {
    if (op === '[bksp]') {
        input = input.slice(0, -1);
        if (input.length == 0) input = '0';
    }
    if (op === '[oct]') input = Number(input).toString(8);
    const nums = op.match(/\d+/g);
    if (op.startsWith('[*')) input = (Number(input) * nums[0]).toString();
    if (op.startsWith('[/')) {
        input = Math.floor(Number(input) / nums[0]).toString();
    }
    if (op.includes('->')) input = input.replaceAll(nums[0], nums[1]);
    if (numOnly.test(op)) input = input === '0' ? nums[0] : input + nums[0];
    return input;
};
const pressAll = (input, ...ops) => {
    ops.forEach((o) => (input = press(input, o)));
    return input;
};

// console.log(press('3', '[4]'));
const A = new Set();
ops.forEach((o1) => {
    A.add(+pressAll('0', o1));
    ops.forEach((o2) => {
        A.add(+pressAll('0', o1, o2));
        ops.forEach((o3) => {
            // console.log(o1, o2, o3);
            A.add(+pressAll('0', o1, o2, o3));
        });
    });
});
console.log(
    'A',
    [...A].reduce((a, c) => a + c, 0)
);

const S = new Set(['0']);
// let i = 0;
while (true) {
    const size = S.size;
    // if (i < 5) console.log('======', [...S]);
    const ss = [...S];
    ops.forEach((o) => {
        ss.forEach((s) => {
            const out = pressAll(s, o);
            if (out.length <= 4) {
                S.add(out);
            }
        });
    });
    if (size === S.size) break;
    // i++;
}
// console.log(S);
console.log(
    'B',
    [...S].reduce((a, c) => a + +c, 0)
);
