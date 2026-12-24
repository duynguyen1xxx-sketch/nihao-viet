// node codex/sua-bien-dieu.js [--ghi]  -> chuẩn hoá biến điệu 一/不 trong pinyin toàn bộ data (theo quy ước của app: ghi thanh đã biến)
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(__dirname + '/soat-cau.js', 'utf8').split('const iss =')[0];
eval(src.replace(/^const /gm, 'var ').replace(/^function /gm, 'var syls=function '));
const GIU_TRUOC = /[第初十统唯万单之周星期一独]/;            // 第一, 统一, 唯一, 万一, 一一, 周一...
const GIU_SAU = /[一二三四五六七八九〇零月号楼层]/;              // số, ngày, tháng, tầng
const GIU_TU = ['一来', '同一', '押一', '一点五'];
const sua = new Map(); const log = [];
function fix(id, zh, py) {
  if (!zh || !py) return; const h = hzs(zh), sy = syls(py.replace(/"[^"]*"/g, '')); if (h.length !== sy.length || /"/.test(py)) return;
  let yiN = -1, buN = -1; const yiFix = {}, buFix = {};
  for (let i = 0; i < h.length; i++) {
    if (sy[i].s === 'yi' && sy[i].t === 1) yiN++;
    if (sy[i].s === 'bu' && sy[i].t === 4) buN++;
    if (i === h.length - 1) break; const nx = sy[i + 1].t;
    if (h[i] === '一' && sy[i].s === 'yi' && sy[i].t === 1 && nx !== 5) {
      const pre = h[i - 1] || '', post = h[i + 1];
      if (GIU_TRUOC.test(pre) || GIU_SAU.test(post) || GIU_TU.some(w => zh.includes(w) && (pre + '一' + post).includes(w))) continue;
      yiFix[yiN] = nx === 4 ? 'í' : 'ì';
    }
    if (h[i] === '不' && sy[i].s === 'bu' && sy[i].t === 4 && nx === 4) buFix[buN] = 'ú';
  }
  if (!Object.keys(yiFix).length && !Object.keys(buFix).length) return;
  let k = -1, out = py.replace(/([yY])ī(?!n)/g, (m, y) => { k++; return yiFix[k] ? y + yiFix[k] : m; });
  k = -1; out = out.replace(/([bB])ù/g, (m, b) => { k++; return buFix[k] ? b + buFix[k] : m; });
  if (out !== py) { sua.set(py, out); log.push(id + ' ' + zh + '\n   ' + py + '\n → ' + out); }
}
for (const l of window.ZH.levels) for (const s of l.lessons || []) {
  for (const v of s.vocab || []) { fix(s.id, v.hz, v.py); v.ex && fix(s.id, v.ex.zh, v.ex.py); }
  for (const g of s.grammar || []) for (const e of g.examples || []) fix(s.id, e.zh, e.py);
  for (const d of s.dialogue || []) fix(s.id, d.zh, d.py);
}
console.log(log.join('\n')); console.log('== ' + sua.size + ' chuoi pinyin can sua');
if (process.argv.includes('--ghi')) {
  const dir = path.join(__dirname, '../data'); let n = 0;
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js'))) {
    let t = fs.readFileSync(path.join(dir, f), 'utf8'), t0 = t;
    for (const [a, b] of sua) { for (const q of ['"', "'"]) { const A = q + a + q; if (t.includes(A)) { n += t.split(A).length - 1; t = t.split(A).join(q + b + q); } }
      // chuỗi nằm trong dạng hz|py|... của script nguồn
      const P = '|' + a + '|'; if (t.includes(P)) { n += t.split(P).length - 1; t = t.split(P).join('|' + b + '|'); } }
    if (t !== t0) fs.writeFileSync(path.join(dir, f), t);
  }
  console.log('da thay ' + n + ' cho');
}
