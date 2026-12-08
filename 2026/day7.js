import data from './day7_input.js';
import { init } from 'npm:dtk-z3-solver-deno-v2@0.1.4';
// import data from './day7_sample.js';
const parseInput = () => {
    return data()
        .split('\n')
        .map((l) => {
            const words = l.match(/[A-Z]+/g);
            const nums = l.match(/[+-]?\d+/g)?.map(Number);
            if (/is at/.test(l)) {
                return { pt: words[0], at: [...nums] };
            }
            if (/from/.test(l)) {
                return { pt: words[0], from: words[1], delta: [...nums] };
            }
            if (/between/.test(l)) {
                return { pt: words[0], between: [words[1], words[2]] };
            }
        });
};

const find = async (target) => {
    const { Context } = await init();
    const { Real, Solver } = Context('main');
    const solver = new Solver();
    const vars = {};

    const getPointVars = (point) => {
        vars[point] = vars[point] ?? {
            y: Real.const(`${point}_y`),
            x: Real.const(`${point}_x`)
        };
        return vars[point];
    };
    parseInput().forEach((l) => {
        const pt = getPointVars(l.pt);
        if (l.from) {
            const from = getPointVars(l.from);
            solver.add(pt.x.eq(from.x.add(Real.val(l.delta[0]))));
            solver.add(pt.y.eq(from.y.add(Real.val(l.delta[1]))));
        } else if (l.between) {
            const a = getPointVars(l.between[0]);
            const b = getPointVars(l.between[1]);
            solver.add(pt.y.eq(a.y.add(b.y).div(Real.val(2))));
            solver.add(pt.x.eq(a.x.add(b.x).div(Real.val(2))));
        } else {
            solver.add(pt.x.eq(Real.val(l.at[0])));
            solver.add(pt.y.eq(Real.val(l.at[1])));
        }
    });
    const result = await solver.check();
    if (result !== 'sat') console.error('unsolved');
    const model = solver.model();
    const v = vars[target];
    return [+model.eval(v.x), +model.eval(v.y)];
};
console.log('A', (await find('SHOVEL')).join(','));
console.log('B', (await find('X')).join(','));
