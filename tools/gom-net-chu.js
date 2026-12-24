// Chép nét chữ (hanzi-writer-data) của mọi chữ Hán có trong data/*.js vào data/hanzi/, và thư viện vào js/vendor/.
// Chạy lại sau khi thêm bài: node tools/gom-net-chu.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), src = path.join(root, 'node_modules/hanzi-writer-data'), out = path.join(root, 'data/hanzi');
fs.mkdirSync(out, { recursive: true }); fs.mkdirSync(path.join(root, 'js/vendor'), { recursive: true });
fs.copyFileSync(path.join(root, 'node_modules/hanzi-writer/dist/hanzi-writer.min.js'), path.join(root, 'js/vendor/hanzi-writer.min.js'));
const chars = new Set();
for (const f of fs.readdirSync(path.join(root, 'data')).filter(f => f.endsWith('.js')))
  for (const c of fs.readFileSync(path.join(root, 'data', f), 'utf8').match(/[一-鿿]/g) || []) chars.add(c);
let ok = 0, miss = [], bytes = 0;
for (const c of chars) {
  const s = path.join(src, c + '.json');
  if (!fs.existsSync(s)) { miss.push(c); continue; }
  const d = path.join(out, c.codePointAt(0).toString(16) + '.json');
  fs.copyFileSync(s, d); bytes += fs.statSync(d).size; ok++;
}
console.log(chars.size + ' chu, chep ' + ok + ', thieu ' + miss.length + (miss.length ? ' (' + miss.join('') + ')' : '') + ', ' + (bytes / 1048576).toFixed(1) + ' MB');
