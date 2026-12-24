// Tạo bảng chuyển giản thể -> phồn thể từ CC-CEDICT gốc (tudien/goc/cedict_ts.u8).
// Chạy: node tools/phon-the.js  ->  data/phonthe.js  (window.ZH_PT = {c: chữ->chữ, w: từ->từ})
// c: mỗi chữ giản thể lấy dạng phồn thể hay gặp nhất. w: chỉ những từ có trong app mà đổi từng chữ sẽ sai (发/髮, 干/幹/乾, 后/後…).
const fs = require('fs'), path = require('path');
const GOC = path.join(__dirname, '..');
const lines = fs.readFileSync(path.join(GOC, 'tudien/goc/cedict_ts.u8'), 'utf8').split('\n');
const han = /\p{Script=Han}/u;
const dem = {}; // giản -> {phồn: số lần}
const tu = [];
for (const l of lines) {
  if (!l || l[0] === '#') continue;
  const m = l.match(/^(\S+) (\S+) \[([^\]]*)\]/); if (!m) continue;
  const [, t, s, py] = m, ts = [...t], ss = [...s];
  if (ts.length !== ss.length) continue;
  if (/^[A-Z]/.test(py)) continue; // bỏ tên riêng viết hoa (họ, địa danh) cho đỡ lệch
  ss.forEach((c, i) => { if (!han.test(c)) return; (dem[c] = dem[c] || {})[ts[i]] = (dem[c][ts[i]] || 0) + 1; });
  if (ss.length >= 2 && ss.length <= 4 && t !== s) tu.push([s, t]);
}
const c = {};
for (const [s, m] of Object.entries(dem)) {
  const best = Object.entries(m).sort((a, b) => b[1] - a[1])[0][0];
  if (best !== s) c[s] = best;
}
// chữ đơn hay gặp mà cách đếm theo từ chọn sai thì sửa tay
Object.assign(c, { '里': '裡', '后': '後', '发': '發', '干': '幹', '面': '面', '台': '台', '只': '只', '么': '麼', '着': '著', '系': '係', '征': '徵', '准': '準', '云': '雲', '历': '歷', '复': '復', '钟': '鐘', '尽': '盡', '余': '餘', '范': '範', '冲': '衝', '松': '鬆', '板': '板', '斗': '鬥', '志': '志', '胡': '胡', '谷': '谷', '丑': '醜', '卷': '卷', '借': '借', '咸': '鹹', '才': '才', '划': '劃', '团': '團', '奸': '奸', '采': '採', '尝': '嘗', '舍': '捨', '向': '向', '朴': '樸', '凶': '兇', '游': '遊', '于': '於', '致': '致', '御': '御', '表': '表', '制': '製', '党': '黨', '占': '佔', '蒙': '蒙', '获': '獲', '汇': '匯', '吁': '籲', '郁': '鬱', '沈': '沈', '叶': '葉', '几': '幾', '历': '歷', '纤': '纖', '扑': '撲', '折': '折', '刮': '刮', '筑': '築', '症': '症', '签': '簽', '须': '須', '摆': '擺', '帘': '簾', '恶': '惡', '困': '困', '杰': '傑', '梁': '梁', '据': '據', '升': '升', '岳': '嶽', '曲': '曲', '伙': '夥', '烟': '煙', '注': '注', '只': '只', '号': '號', '辟': '闢', '适': '適', '药': '藥', '确': '確', '划': '劃', '尸': '屍', '秋': '秋', '饥': '飢', '致': '致', '仆': '僕', '腊': '臘', '蜡': '蠟', '姜': '薑', '欲': '欲', '涂': '塗', '灶': '灶', '弦': '弦', '它': '它', '布': '布', '克': '克', '谊': '誼', '奋': '奮', '弥': '彌' });
for (const k of Object.keys(c)) if (c[k] === k) delete c[k];
const doi = s => [...s].map(ch => c[ch] || ch).join('');
// chỉ giữ từ xuất hiện trong nội dung app
let text = '';
for (const f of fs.readdirSync(path.join(GOC, 'data')).filter(f => f.endsWith('.js') && !['phonthe.js'].includes(f))) text += fs.readFileSync(path.join(GOC, 'data', f), 'utf8');
const w = {};
for (const [s, t0] of tu) { const t = t0.replace(/裏/g, "裡").replace(/臺/g, "台"); if (doi(s) !== t && text.includes(s) && !w[s]) w[s] = t; }
fs.writeFileSync(path.join(GOC, 'data/phonthe.js'), '/* Bảng giản -> phồn tạo từ CC-CEDICT (CC BY-SA 4.0) bằng tools/phon-the.js */\nwindow.ZH_PT=' + JSON.stringify({ c, w }) + ';\n');
console.log('chu', Object.keys(c).length, 'tu', Object.keys(w).length, 'kb', Math.round(fs.statSync(path.join(GOC, 'data/phonthe.js')).size / 1024));
