import data from './day7_input.js';
// import data from './day7_sample.js';
const S = {};
data()
    .split('\n')
    .forEach((l) => {
        const words = l.match(/[A-Z]+/g);
        const nums = l.match(/[+-]?\d+/g)?.map(Number);
        if (/is at/.test(l)) {
            S[words[0]] = [...nums];
        }
        if (/from/.test(l)) {
            S[words[0]] = { from: words[1], delta: [...nums] };
        }
        if (/between/.test(l)) {
            S[words[0]] = { between: [words[1], words[2]] };
        }
    });

while (true) {
    Object.entries(S).forEach(([k, v]) => {
        if (v.from && Array.isArray(S[v.from])) {
            S[k] = [S[v.from][0] + v.delta[0], S[v.from][1] + v.delta[1]];
        }
        if (
            v.between &&
            Array.isArray(S[v.between[0]]) &&
            Array.isArray(S[v.between[1]])
        ) {
            const [x1, y1] = S[v.between[0]];
            const [x2, y2] = S[v.between[1]];
            S[k] = [x1 + (x2 - x1) / 2, y1 + (y2 - y1) / 2];
        }
    });
    if (Array.isArray(S.SHOVEL)) {
        console.log('A', S.SHOVEL.join(','));
        break;
    }
    // if (Array.isArray(S.X)) {
    //     console.log('B', S.X);
    //     break;
    // }
}
