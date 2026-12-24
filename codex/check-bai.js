// node codex/check-bai.js hsk1-11 hsk2-1  -> soát các bài có id bắt đầu bằng tiền tố đã cho
global.window = {}; const fs = require('fs');
for (const f of fs.readdirSync('data').filter(f => f.endsWith('.js'))) require('../data/' + f);
const pre = process.argv.slice(2);
const syl = p => (p.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').match(/(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(iang|iong|uang|ueng|ang|eng|ing|ong|ian|iao|uai|uan|van|ai|ei|ao|ou|an|en|er|in|un|vn|ia|ie|iu|ua|uo|ui|ue|ve|a|o|e|i|u|v|ü)(?![aeiouv])(r(?![aeiouv]))?/g) || []).length;
const hz = s => [...s.replace(/[^一-鿿]/g, '')].length, er = s => (s.match(/儿/g) || []).length;
const bad = (z, p) => { const d = hz(z) - syl(p.replace(/'/g, ' ')); return d && d !== er(z); };
const iss = []; let n = 0, w = 0;
for (const l of window.ZH.levels) for (const s of l.lessons) { if (!pre.some(p => s.id.startsWith(p))) continue; n++;
  for (const v of s.vocab) { w++;
    if (bad(v.hz, v.py)) iss.push('py ' + s.id + ' ' + v.hz + ' ' + v.py);
    if (hz(v.hz) !== v.hv.trim().split(/\s+/).length) iss.push('hv ' + s.id + ' ' + v.hz + ' ' + v.hv);
    if (bad(v.ex.zh, v.ex.py)) iss.push('vd ' + v.ex.zh + ' | ' + v.ex.py); }
  for (const g of s.grammar || []) for (const e of g.examples) if (bad(e.zh, e.py)) iss.push('np ' + e.zh + ' | ' + e.py);
  for (const d of s.dialogue) if (bad(d.zh, d.py.replace(/"[^"]*"/g, ''))) iss.push('thoai ' + d.zh + ' | ' + d.py);
  for (const c of s.write) if (!s.vocab.some(v => v.hz.includes(c))) iss.push('write ' + c + ' ' + s.id);
}
console.log(n + ' bai, ' + w + ' tu'); console.log(iss.join('\n') || 'KHONG LOI');
