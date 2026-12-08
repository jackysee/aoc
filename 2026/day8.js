import data from './day8_input.js';
// import data from './day8_sample.js';
const lines = data().split('\n');
const seed = lines[0].split(' ')[1];
const start = +lines[1].match(/\d+/)[0];
const len = +lines[2].match(/\d+/)[0];

console.log({ seed, start, len });

const extend = (s, n) => {
    return s + [...s.slice(n, n + n + 1)].reverse().join('');
};

console.log(extend('abcdea', 1));
const findPwd = (seed, start, len) => {
    const minLen = start + len + 1;
    let i = 0;
    let pwd = seed;
    while (pwd.length < minLen) {
        pwd = extend(pwd, i);
        i++;
    }
    return pwd.slice(start - 1, start - 1 + len);
};

console.log(findPwd('abcde', 60, 8));
console.log(findPwd(seed, start, len));

// const newStart = 100000000000000;
