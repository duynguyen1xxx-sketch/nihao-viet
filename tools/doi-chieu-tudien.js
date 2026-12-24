// Đối chiếu từ trong app với CC-CEDICT (tudien/goc/cedict_ts.u8). Chạy: node tools/doi-chieu-tudien.js
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
global.window = { ZH: { levels: [] } };
for (const f of fs.readdirSync(path.join(root, 'data')).filter(f => f.endsWith('.js'))) require(path.join(root, 'data', f));
const ced = new Map(), chars = new Set();
let entries = 0, single = 0, multi = 0, proper = 0, variant = 0;
for (const line of fs.readFileSync(path.join(root, 'tudien/goc/cedict_ts.u8'), 'utf8').split('\n')) {
  const m = line.match(/^(\S+) (\S+) \[([^\]]*)\] \/(.*)\/\s*$/); if (!m) continue;
  entries++; const [, , s, py, en] = m;
  if (/^[A-Z]/.test(py)) proper++;
  if (/^(old )?variant of|^see |^used in /.test(en)) variant++;
  [...s].length === 1 ? single++ : multi++;
  for (const c of s) if (/\p{Script=Han}/u.test(c)) chars.add(c);
  if (!ced.has(s)) ced.set(s, []); ced.get(s).push({ py, en });
}
const app = new Map();
for (const l of window.ZH.levels) for (const s of l.lessons || []) for (const v of s.vocab || []) {
  const k = v.hz.trim(); if (!app.has(k)) app.set(k, l.id);
}
const words = [...app.keys()], isWord = w => /^\p{Script=Han}+$/u.test(w);
const appWords = words.filter(isWord), phrases = words.filter(w => !isWord(w));
const hit = appWords.filter(w => ced.has(w)), miss = appWords.filter(w => !ced.has(w));
const appChars = new Set(); for (const l of window.ZH.levels) for (const c of JSON.stringify(l).match(/\p{Script=Han}/gu) || []) appChars.add(c);
const strokeChars = new Set(fs.readdirSync(path.join(root, 'node_modules/hanzi-writer-data')).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5)));
const out = [
  'CC-CEDICT: ' + entries + ' muc, ' + ced.size + ' tu khac nhau (' + single + ' muc 1 chu, ' + multi + ' muc nhieu chu), ' + chars.size + ' chu Han',
  '  trong do ten rieng ~' + proper + ', muc "bien the / xem" ~' + variant,
  'App: ' + words.length + ' muc tu vung = ' + appWords.length + ' tu + ' + phrases.length + ' cau/cum co dau cau',
  '  tu co trong CC-CEDICT: ' + hit.length + ' (' + (100 * hit.length / appWords.length).toFixed(1) + '%), khong co: ' + miss.length,
  '  chu Han dung trong app: ' + appChars.size + ', co du lieu net: ' + [...appChars].filter(c => strokeChars.has(c)).length,
  'Chu co du lieu net (hanzi-writer-data): ' + strokeChars.size + ', trong do co trong CC-CEDICT: ' + [...strokeChars].filter(c => chars.has(c)).length,
  'Tu CC-CEDICT chua co trong app: ' + (ced.size - hit.length),
];
fs.mkdirSync(path.join(root, 'tudien'), { recursive: true });
fs.writeFileSync(path.join(root, 'tudien/app-khong-co-trong-cedict.txt'), miss.map(w => w + '\t' + app.get(w)).join('\n') + '\n');
console.log(out.join('\n'));
console.log('Vi du tu app khong co trong CC-CEDICT:', miss.slice(0, 40).join(' '));
