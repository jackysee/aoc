import data from './day6_input.js';
// import data from './day6_sample.js';
const N = data()
    .split('\n')
    .map((l) => {
        const [id, ns] = l.split('-');
        return { id, nodes: ns.split(',') };
    });

const ids = new Set(N.flatMap((N) => [N.id, ...N.nodes]));
const NS = [];
const M = {};
ids.forEach((id) => {
    const ns = [];
    N.forEach((n) => {
        if (n.id === id) ns.push(...n.nodes);
        if (n.nodes.includes(id)) ns.push(n.id);
    });
    NS.push({ id, nodes: [...new Set(ns)] });
    M[id] = [...new Set(ns)];
});

const corners = NS.filter(({ _id, nodes }) => nodes.length === 2);
const inners = NS.filter(({ _id, nodes }) => nodes.length === 4);

const dist = (start, end) => {
    const seen = new Set([start.id]);
    const queue = [{ id: start.id, dist: 0 }];
    while (queue.length) {
        const p = queue.shift();
        if (p.id === end.id) {
            return p.dist;
        }
        M[p.id].forEach((n) => {
            if (seen.has(n)) return;
            seen.add(n);
            queue.push({ id: n, dist: p.dist + 1 });
        });
    }
    return Infinity;
};

const getDs = (id) => {
    return corners.map((e) => dist({ id }, e));
};

let len;
for (const n of inners) {
    const ds = getDs(n.id);
    if (new Set(ds).size === 1) {
        // console.log({ ds });
        len = ds[0];
        console.log('A', n.id);
        break;
    }
}

const POS = {
    1: [47, 30],
    2: [29, 59],
    3: [56, 35]
};

const pt1_ds = getDs('1');
const pt2_ds = getDs('2');
const pt3_ds = getDs('3');

const getXYs = (ds) => {
    const [d00, ...rest] = ds;
    const oppIndex = rest.findIndex((d) => d00 + d === 2 * len);
    const [dN0, d0N] = rest.filter((_, idx) => idx !== oppIndex);
    return [
        [(len + d00 - dN0) / 2, (len + d00 - d0N) / 2],
        [(len + d00 - d0N) / 2, (len + d00 - dN0) / 2]
    ];
};

const getCornersCombo = (ds) => {
    return [
        ds,
        [...ds.slice(1), ...ds.slice(0, 1)],
        [...ds.slice(2), ...ds.slice(0, 2)],
        [...ds.slice(3), ...ds.slice(0, 3)]
    ];
};

const pt1s = getCornersCombo(pt1_ds).flatMap(getXYs);
const pt2s = getCornersCombo(pt2_ds).flatMap(getXYs);
const pt3s = getCornersCombo(pt3_ds).flatMap(getXYs);
const pt2026s = getCornersCombo(getDs('2026')).flatMap(getXYs);

pt1s.forEach((pt, idx) => {
    const [dx, dy] = [POS[1][0] - pt[0], POS[1][1] - pt[1]];
    const pt2 = [pt2s[idx][0] + dx, pt2s[idx][1] + dy];
    const pt3 = [pt3s[idx][0] + dx, pt3s[idx][1] + dy];
    const pt2026 = [pt2026s[idx][0] + dx, pt2026s[idx][1] + dy];
    if (
        pt2.join(',') === POS[2].join(',') &&
        pt3.join(',') === POS[3].join(',')
    ) {
        console.log('B', pt2026.join(','));
    }
});
