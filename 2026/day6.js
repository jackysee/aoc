import data from './day6_input.js';
// import data from './day6_sample.js';
const N = data()
    .split('\n')
    .map((l) => {
        const [id, ns] = l.split('-');
        return { id, nodes: ns.split(',') };
    });

const ids = new Set(N.flatMap((N) => [N.id, ...N.nodes]));
console.log(ids);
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

for (const n of inners) {
    const ds = corners.map((e) => dist(n, e));
    if (new Set(ds).size === 1) {
        console.log(n);
        break;
    }
}
