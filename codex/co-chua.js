// node codex/co-chua.js 词1 词2 ... -> cho biết từ nào đã có trong app
global.window = {}; const fs = require('fs');
for (const f of fs.readdirSync('data').filter(f => f.endsWith('.js'))) require('../data/' + f);
const m = {}; for (const l of window.ZH.levels) for (const s of l.lessons) for (const v of s.vocab || []) m[v.hz] = s.id;
const args = process.argv.slice(2); console.log('DA CO: ' + args.filter(w => m[w]).map(w => w + '(' + m[w] + ')').join(' '));
