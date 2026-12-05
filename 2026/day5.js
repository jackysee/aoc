import data from './day5_input.js';
// import data from './day5_sample.js';
const ops = data().split(' ');

const doOp = (input, op) => {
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
    if (/^\[\d+\]$/.test(op)) input = input === '0' ? nums[0] : input + nums[0];
    return input;
};
const press = (input, ...ops) => {
    ops.forEach((o) => (input = doOp(input, o)));
    return input;
};
const sum = (S) => [...S].reduce((a, c) => a + +c, 0);

const S = new Set(['0']);
let i = 0;
while (true) {
    const size = S.size;
    const ss = [...S];
    ops.forEach((o) => {
        ss.forEach((s) => {
            const out = press(s, o);
            if (out.length <= 4) S.add(out);
        });
    });
    if (i === 2) console.log('A', sum(S));
    if (size === S.size) break;
    i++;
}
console.log('B', sum(S));
