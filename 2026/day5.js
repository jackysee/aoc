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

const A = new Set();
ops.forEach((o1) => {
    A.add(+press('0', o1));
    ops.forEach((o2) => {
        A.add(+press('0', o1, o2));
        ops.forEach((o3) => {
            // console.log(o1, o2, o3);
            A.add(+press('0', o1, o2, o3));
        });
    });
});
console.log(
    'A',
    [...A].reduce((a, c) => a + c, 0)
);

const B = new Set(['0']);
while (true) {
    const size = B.size;
    const ss = [...B];
    ops.forEach((o) => {
        ss.forEach((s) => {
            const out = press(s, o);
            if (out.length <= 4) B.add(out);
        });
    });
    if (size === B.size) break;
}
console.log(
    'B',
    [...B].reduce((a, c) => a + +c, 0)
);
