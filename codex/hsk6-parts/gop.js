// Soát và gộp các phần bài HSK6 do Claude / Codex / Grok soạn.
// node codex/hsk6-parts/gop.js            -> chỉ soát mọi file codex/hsk6-parts/*.json
// node codex/hsk6-parts/gop.js a.json     -> chỉ soát file đó (vẫn so trùng với data + các phần khác)
// node codex/hsk6-parts/gop.js --ghi      -> soát, nếu sạch thì nối vào data/hsk6.js, đánh id hsk6-11, 12…
// Mỗi file phần là mảng JSON các bài: {title,titleZh,goal,vocab:[{hz,py,vi,hv,ex:{zh,py,vi}}],grammar:[{point,explain,examples:[{zh,py,vi}]}],dialogue:[{who,zh,py,vi}],write:[...]}
global.window = {}; const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..', '..'), dir = __dirname;
for (const f of fs.readdirSync(path.join(root, 'data')).filter(f => /^hsk/.test(f))) require(path.join(root, 'data', f));
const args = process.argv.slice(2), ghi = args.includes('--ghi');
const chon = args.filter(a => a.endsWith('.json')).map(a => path.basename(a));
const files = fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort();
const syl = p => (p.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').match(/(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(iang|iong|uang|ueng|ang|eng|ing|ong|ian|iao|uai|uan|van|ai|ei|ao|ou|an|en|er|in|un|vn|ia|ie|iu|ua|uo|ui|ue|ve|a|o|e|i|u|v|ü)(?![aeiouv])(r(?![aeiouv]))?/g) || []).length;
const hz = s => [...s.replace(/[^一-鿿]/g, '')].length, er = s => (s.match(/儿/g) || []).length;
const bad = (z, p) => { const d = hz(z) - syl(p.replace(/'/g, ' ')); return d && d !== er(z); };
const seen = {}, pt = {}, ptk = {}; const kp = p => (p.match(/[\u4e00-\u9fff]+/g) || []).join('');
for (const l of window.ZH.levels) if (/^hsk/.test(l.id)) for (const s of l.lessons) {
  for (const v of s.vocab) seen[v.hz] = s.id; for (const g of s.grammar || []) { pt[g.point] = s.id; if (kp(g.point)) ptk[kp(g.point)] = s.id; } }
const iss = [], moi = []; let n = 0, w = 0;
for (const f of files) {
  let arr; try { arr = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { iss.push(f + ' JSON HONG: ' + e.message); continue; }
  const kt = !chon.length || chon.includes(f);
  arr.forEach((s, i) => { const id = f.replace('.json', '') + '#' + (i + 1); s._id = id; moi.push(s);
    const P = m => kt && iss.push(m);
    for (const k of ['title', 'titleZh', 'goal']) if (!s[k]) P('thieu ' + k + ' ' + id);
    if (!Array.isArray(s.vocab) || s.vocab.length < 8) P('vocab it ' + id);
    if (!s.grammar || s.grammar.length !== 2) P('grammar phai 2 ' + id);
    if (!s.dialogue || s.dialogue.length < 6) P('thoai it ' + id);
    if (!s.write || s.write.length < 4) P('write it ' + id);
    if (kt) n++;
    for (const v of s.vocab || []) { if (kt) w++;
      if (seen[v.hz]) P('TRUNG TU ' + v.hz + ' ' + seen[v.hz] + ' / ' + id); seen[v.hz] = id;
      if (!v.ex || !v.ex.zh || !v.ex.zh.includes(v.hz)) P('VD khong chua tu ' + v.hz + ' ' + id);
      if (bad(v.hz, v.py)) P('py ' + id + ' ' + v.hz + ' ' + v.py);
      if (!v.hv || hz(v.hz) !== v.hv.trim().split(/\s+/).length) P('hv ' + id + ' ' + v.hz + ' ' + v.hv);
      if (v.ex && bad(v.ex.zh, v.ex.py)) P('vd ' + v.ex.zh + ' | ' + v.ex.py); }
    for (const g of s.grammar || []) { if (pt[g.point]) P('TRUNG NP ' + g.point + ' ' + pt[g.point] + ' / ' + id); pt[g.point] = id; const k = kp(g.point); if (k && ptk[k] && ptk[k] !== id) P('GAN TRUNG NP ' + g.point + ' ' + ptk[k] + ' / ' + id); if (k) ptk[k] = id;
      if (!g.examples || g.examples.length < 2) P('np it vd ' + id);
      for (const e of g.examples || []) if (bad(e.zh, e.py)) P('np ' + e.zh + ' | ' + e.py); }
    for (const d of s.dialogue || []) { if (!d.who) P('thoai thieu who ' + id); if (bad(d.zh, d.py.replace(/"[^"]*"/g, ''))) P('thoai ' + d.zh + ' | ' + d.py); }
    for (const c of s.write || []) if (!(s.vocab || []).some(v => v.hz.includes(c))) P('write ' + c + ' ' + id);
  });
}
const thieuF = path.join(root, 'codex', 'hsk-list', 'thieu-hsk6.txt');
if (fs.existsSync(thieuF)) { const t = fs.readFileSync(thieuF, 'utf8').split(/\s+/).filter(Boolean);
  const con = t.filter(x => !seen[x]); fs.writeFileSync(path.join(dir, 'con-lai.txt'), con.join('\n') + '\n');
  const ngoai = moi.flatMap(s => s.vocab).filter(v => !t.includes(v.hz)).map(v => v.hz);
  console.log('HSK6 thieu ' + t.length + ', con lai ' + con.length + ' (ghi o codex/hsk6-parts/con-lai.txt)');
  if (ngoai.length) console.log('Tu ngoai danh sach thieu (kiem lai): ' + ngoai.join(' ')); }
console.log(n + ' bai, ' + w + ' tu duoc soat'); console.log(iss.join('\n') || 'KHONG LOI');
if (ghi) { if (iss.length) { console.log('CO LOI, KHONG GHI'); process.exit(1); }
  const F = path.join(root, 'data', 'hsk6.js'); global.window = {}; delete require.cache[require.resolve(F)]; require(F);
  const L = window.ZH.levels[0]; let k = L.lessons.length;
  for (const s of moi) { k++; const { _id, ...rest } = s; L.lessons.push({ id: 'hsk6-' + String(k).padStart(2, '0'), title: rest.title, titleZh: rest.titleZh, goal: rest.goal, video: null, vocab: rest.vocab, grammar: rest.grammar, dialogue: rest.dialogue, write: rest.write }); }
  fs.writeFileSync(F, '(window.ZH = window.ZH || { levels: [] }).levels.push(' + JSON.stringify(L, null, 1) + ');\n');
  const bak = path.join(dir, 'da-gop'); fs.mkdirSync(bak, { recursive: true });
  for (const f of files) fs.renameSync(path.join(dir, f), path.join(bak, Date.now() + '-' + f));
  console.log('Da ghi ' + moi.length + ' bai vao data/hsk6.js, tong ' + L.lessons.length + ' bai'); }
