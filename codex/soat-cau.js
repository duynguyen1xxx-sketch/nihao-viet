// node codex/soat-cau.js  -> quét toàn bộ câu trong mọi bài, in lỗi theo loại
global.window = {}; const fs = require('fs');
for (const f of fs.readdirSync(__dirname + '/../data').filter(f => f.endsWith('.js'))) require('../data/' + f);
const strip = p => p.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const SYL = /(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(iang|iong|uang|ueng|ang|eng|ing|ong|ian|iao|uai|uan|van|ai|ei|ao|ou|an|en|er|in|un|vn|ia|ie|iu|ua|uo|ui|ue|ve|a|o|e|i|u|v|ü)(?![aeiouv])(r(?![aeiouv]))?/g;
const HZ = /[一-鿿]/g;
const hzs = s => s.match(HZ) || [];
// tách pinyin thành âm tiết, giữ dấu thanh
function syls(p) {
  const out = []; const words = p.replace(/[’']/g, ' ').split(/[^A-Za-zÀ-ɏ̀-ͯüÜ]+/).filter(Boolean);
  for (const w of words) { const plain = strip(w); let m; SYL.lastIndex = 0; let last = 0;
    const nfd = w.normalize('NFD'); // map vị trí: dùng chuỗi thường đã bỏ dấu để cắt, lấy thanh từ đoạn tương ứng
    const chars = [...nfd]; const base = []; const tone = [];
    for (const c of chars) { if (/[̀-ͯ]/.test(c)) { if (base.length) tone[base.length - 1] = c; } else base.push(c.toLowerCase()); }
    const b = base.join('');
    while ((m = SYL.exec(b))) { let t = 5; for (let i = m.index; i < m.index + m[0].length; i++) { const c = tone[i]; if (c === '̄') t = 1; else if (c === '́') t = 2; else if (c === '̌') t = 3; else if (c === '̀') t = 4; }
      out.push({ s: m[0], t }); } }
  return out;
}
const iss = {}; const add = (k, m) => (iss[k] = iss[k] || []).push(m);
const seen = new Map(); let nCau = 0, nBai = 0;
function pair(id, kind, zh, py, vi) {
  nCau++;
  if (!zh || !py || !vi || !zh.trim() || !py.trim() || !vi.trim()) { add('thieu-truong', `${id} ${kind}: ${zh} | ${py} | ${vi}`); return; }
  if (/[A-Za-z]/.test(zh.replace(/[A-Z]{2,}|WeChat|Wi-?Fi|App|APP|CEO|Taobao|Didi|KTV|OK|ok|DIY|VIP|PPT|IT|QQ|ID|GPS|USB|[0-9]/g, ''))) add('latin-trong-zh', `${id} ${kind}: ${zh}`);
  const h = hzs(zh), sy = syls(py.replace(/"[^"]*"/g, ''));
  const er = (zh.match(/儿/g) || []).length;
  if (h.length !== sy.length && h.length - sy.length !== er && !/→/.test(py)) add('so-am-tiet', `${id} ${kind}: ${zh} | ${py} (${h.length}/${sy.length})`);
  else if (h.length === sy.length) for (let i = 0; i < h.length - 1; i++) {
    const c = h[i], a = sy[i], nx = sy[i + 1];
    if (c === '不' && a.s === 'bu') { if (nx.t === 4 && a.t === 4) add('bien-dieu', `${id} ${kind}: 不 ${zh} | ${py}`); if (nx.t !== 4 && nx.t !== 5 && a.t === 2) add('bien-dieu', `${id} ${kind}: 不 bú trước thanh ${nx.t}: ${zh} | ${py}`); }
    if (c === '一' && a.s === 'yi') { if (a.t === 2 && nx.t !== 4 && nx.t !== 5) add('bien-dieu', `${id} ${kind}: 一 yí trước thanh ${nx.t}: ${zh} | ${py}`); if (a.t === 4 && nx.t === 4) add('bien-dieu', `${id} ${kind}: 一 yì trước thanh 4: ${zh} | ${py}`); }
  }
  const endZ = /[。！？…”）」』~～]$/.test(zh.trim()), endP = /[.!?…"”)]$/.test(py.trim());
  if (kind !== 'tu' && endZ !== endP && h.length > 4) add('dau-cau', `${id} ${kind}: ${zh} | ${py}`);
  if (/[？?]$/.test(zh.trim()) !== /\?$/.test(py.trim()) && kind !== 'tu') add('dau-hoi', `${id} ${kind}: ${zh} | ${py}`);
  if (/\s{2,}|^\s|\s$/.test(py) || /\s[,.!?]/.test(py)) add('khoang-trang', `${id} ${kind}: ${py}`);
  if (kind !== 'tu' && h.length > 6) { const k = zh.trim(); if (seen.has(k) && seen.get(k) !== id) add('cau-lap', `${id} = ${seen.get(k)}: ${k}`); else seen.set(k, id); }
}
for (const l of window.ZH.levels) for (const s of l.lessons || []) {
  if (!s.vocab && !s.dialogue) continue; nBai++;
  for (const v of s.vocab || []) {
    pair(s.id, 'tu', v.hz, v.py, v.vi);
    if (v.hv !== undefined && v.hv.trim() && hzs(v.hz).length !== v.hv.trim().split(/\s+/).length) add('han-viet', `${s.id} ${v.hz} ${v.hv}`);
    if (v.ex) { pair(s.id, 'vd ' + v.hz, v.ex.zh, v.ex.py, v.ex.vi);
      const core = v.hz.replace(/儿$/, '');
      if (v.ex.zh && !v.ex.zh.includes(core) && core.length > 1) add('vd-thieu-tu', `${s.id} ${v.hz}: ${v.ex.zh}`); }
  }
  for (const g of s.grammar || []) for (const e of g.examples || []) pair(s.id, 'np', e.zh, e.py, e.vi);
  for (const d of s.dialogue || []) pair(s.id, 'thoai', d.zh, d.py, d.vi);
  for (const c of s.write || []) if (!(s.vocab || []).some(v => v.hz.includes(c))) add('chu-viet', `${s.id} ${c}`);
}
console.log(nBai + ' bai, ' + nCau + ' cau/tu da quet');
for (const k of Object.keys(iss)) { console.log('\n## ' + k + ' (' + iss[k].length + ')'); console.log(iss[k].slice(0, +process.argv[2] || 40).join('\n')); }
