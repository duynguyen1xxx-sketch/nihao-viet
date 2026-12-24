// Chuyển CC-CEDICT (tudien/goc/cedict_ts.u8) thành data/tudien/cedict.txt cho mục Tra từ.
// Mỗi dòng: giản thể \t pinyin có dấu \t nghĩa tiếng Anh (cách nhau bằng " / ").
// Bỏ mục chỉ là biến thể chữ phồn thể; gộp các mục trùng chữ. Chạy lại khi cập nhật CC-CEDICT.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const MARK = { a: 'āáǎà', o: 'ōóǒò', e: 'ēéěè', i: 'īíǐì', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
function syl(s) {
  const m = s.match(/^([a-zü:]+)([1-5])$/i); if (!m) return s.replace(/u:/g, 'ü');
  let w = m[1].replace(/u:/gi, 'ü'); const n = +m[2]; if (n === 5) return w;
  const lo = w.toLowerCase();
  let i = lo.search(/[ae]/); if (i < 0) i = lo.includes('ou') ? lo.indexOf('o') : Math.max(...['i', 'o', 'u', 'ü'].map(v => lo.lastIndexOf(v)));
  if (i < 0) return w;
  const ch = w[i], mk = MARK[ch.toLowerCase()]; if (!mk) return w;
  const c = ch === ch.toLowerCase() ? mk[n - 1] : mk[n - 1].toUpperCase();
  return w.slice(0, i) + c + w.slice(i + 1);
}
const py = p => p.split(' ').map(syl).join(' ').replace(/ ([,·]) /g, '$1 ').replace(/ r(?= |$)/g, 'r');
// tham chiếu trong nghĩa: 綠帽子|绿帽子[lu:4 mao4 zi5] -> 绿帽子 (lǜ mào zi)
const ref = d => d.replace(/(?:[^\s|\[\]]+\|)?([^\s|\[\]]+)\[([^\]]+)\]/g, (_, w, p) => w + ' (' + py(p) + ')');
const out = new Map(); let skip = 0;
for (const line of fs.readFileSync(path.join(root, 'tudien/goc/cedict_ts.u8'), 'utf8').split('\n')) {
  const m = line.match(/^(\S+) (\S+) \[([^\]]*)\] \/(.*)\/\s*$/); if (!m) continue;
  const [, , s, p, en] = m;
  const defs = en.split('/').map(d => d.trim()).filter(d => d && !/^(old )?variant of /i.test(d) && !/^CL:/.test(d)).map(ref);
  if (!defs.length) { skip++; continue; }
  const k = s + '\t' + py(p);
  if (out.has(k)) out.get(k).push(...defs); else out.set(k, defs);
}
const lines = [...out].map(([k, d]) => k + '\t' + [...new Set(d)].join(' / ').replace(/\t/g, ' '));
lines.sort((a, b) => a.split('\t')[0].length - b.split('\t')[0].length); // từ ngắn trước để kết quả gọn
fs.mkdirSync(path.join(root, 'data/tudien'), { recursive: true });
const head = '# CC-CEDICT, MDBG, CC BY-SA 4.0 (https://cc-cedict.org) - đã chuyển pinyin sang dấu thanh, bỏ mục chỉ là biến thể\n';
fs.writeFileSync(path.join(root, 'data/tudien/cedict.txt'), head + lines.join('\n') + '\n');
console.log(lines.length + ' muc, bo ' + skip + ' muc bien the, ' + (fs.statSync(path.join(root, 'data/tudien/cedict.txt')).size / 1048576).toFixed(1) + ' MB');
console.log(lines.filter(l => /^(你好|学习|绿|女儿|哪儿|中国)\t/.test(l)).join('\n'));
