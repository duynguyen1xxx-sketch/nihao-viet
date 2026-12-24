// Bổ sung khóa Phát âm: quy tắc viết gọn, dấu nháy, weng, thanh 3 nửa, bài cặp thanh (pa-07), bài 儿化 (pa-08). Chạy 1 lần.
const fs = require('fs'), f = __dirname + '/../data/phatam.js';
let t = fs.readFileSync(f, 'utf8');
if (t.includes("'pa-07'")) { console.log('da co'); process.exit(0); }
const rep = (a, b) => { if (!t.includes(a)) throw 'khong thay: ' + a.slice(0, 60); t = t.replace(a, b); };
const q = s => JSON.stringify(s);

// đổi thanh một âm tiết: tone 0..4 (0 = thanh nhẹ)
const MARK = { a: 'āáǎà', o: 'ōóǒò', e: 'ēéěè', i: 'īíǐì', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
const plain = s => s.normalize('NFD').replace(/[̄́̌̀]/g, '').normalize('NFC');
const toneOf = s => { for (const [v, m] of Object.entries(MARK)) for (let i = 0; i < 4; i++) if (s.includes(m[i])) return i + 1; return 0; };
function setTone(syl, n) {
  const p = plain(syl); if (!n) return p;
  const lo = p.toLowerCase();
  let idx = ['a', 'e'].map(v => lo.indexOf(v)).find(i => i >= 0);
  if (idx === undefined) idx = lo.includes('ou') ? lo.indexOf('o') : Math.max(...['i', 'o', 'u', 'ü'].map(v => lo.lastIndexOf(v)));
  const ch = p[idx], m = MARK[ch.toLowerCase()]; let c = m[n - 1]; if (ch !== ch.toLowerCase()) c = c.toUpperCase();
  return p.slice(0, idx) + c + p.slice(idx + 1);
}
const pair = (hz, a, b, h) => {
  const py = a + b, ta = toneOf(a), tb = toneOf(b), alt = new Set();
  for (const [x, y] of [[ta % 4 + 1, tb], [ta, tb === 0 ? 1 : (tb % 4) + 1], [(ta + 1) % 4 + 1, tb === 0 ? 0 : (tb + 1) % 4 + 1]]) {
    const s = setTone(a, x) + setTone(b, y); if (s !== py) alt.add(s);
  }
  return { k: py, py, say: hz, ex: hz, char: hz[0], alt: [...alt].slice(0, 3), h };
};

// 1) pa-03: quy tắc viết gọn, dấu nháy, vần weng
rep("{ t: 'Quy tắc viết', d:",
  "{ t: 'Vần viết gọn: iu, ui, un', d: 'Ba vần này viết rút gọn nhưng đọc đủ: iu là iou (六 liù ≈ “liêu”), ui là uei (对 duì ≈ “tuây”), un là uen (春 chūn ≈ “truân”). Đứng một mình thì viết đủ: you, wei, wen. Đọc theo mặt chữ thành “liu”, “tui” là sai.', ex: [{ zh: '六', py: 'liù', vi: 'sáu' }, { zh: '对', py: 'duì', vi: 'đúng' }, { zh: '春', py: 'chūn', vi: 'mùa xuân' }] },\n        { t: 'Dấu nháy ’ tách âm tiết', d: 'Khi âm tiết sau bắt đầu bằng a, o, e mà dễ đọc dính vào âm trước, pinyin đặt dấu nháy: Xī’ān (西安, 2 âm tiết) khác xiān (先, 1 âm tiết); nǚ’ér (女儿); Tiān’ānmén.', ex: [{ zh: '西安', py: 'Xī’ān', vi: 'Tây An' }, { zh: '女儿', py: 'nǚ’ér', vi: 'con gái' }] },\n        { t: 'Quy tắc viết', d:");
rep("{ k: 'üe',", "{ k: 'ueng', ex: '翁', py: 'wēng', say: '翁', h: '“uâng”, chỉ đứng một mình, viết weng' }, { k: 'üe',");

// 2) pa-04: thanh 3 đọc nửa
rep("{ t: '不 (bù)',", "{ t: 'Thanh 3 đọc nửa', d: 'Thanh 3 chỉ đọc đủ “xuống rồi lên” khi đứng một mình hoặc cuối câu. Đứng trước thanh 1, 2, 4 hay thanh nhẹ thì chỉ hạ thấp xuống, không vòng lên (半三声). Người Việt hay đọc thành dấu hỏi đầy đủ nên nghe nặng nề.', ex: [{ zh: '老师', py: 'lǎoshī', vi: 'thầy giáo (lǎo chỉ hạ thấp)' }, { zh: '很忙', py: 'hěn máng', vi: 'rất bận' }, { zh: '考试', py: 'kǎoshì', vi: 'thi' }] },\n        { t: '不 (bù)',");

// 3) bài mới
const P = [
  ['Thanh 1 + …', [['飞机', 'fēi', 'jī', 'máy bay · 1+1'], ['中国', 'Zhōng', 'guó', 'Trung Quốc · 1+2'], ['铅笔', 'qiān', 'bǐ', 'bút chì · 1+3'], ['生日', 'shēng', 'rì', 'sinh nhật · 1+4'], ['妈妈', 'mā', 'ma', 'mẹ · 1+nhẹ']]],
  ['Thanh 2 + …', [['明天', 'míng', 'tiān', 'ngày mai · 2+1'], ['学习', 'xué', 'xí', 'học tập · 2+2'], ['苹果', 'píng', 'guǒ', 'táo · 2+3'], ['学校', 'xué', 'xiào', 'trường học · 2+4'], ['朋友', 'péng', 'you', 'bạn bè · 2+nhẹ']]],
  ['Thanh 3 + …', [['老师', 'lǎo', 'shī', 'thầy cô · 3+1'], ['旅游', 'lǚ', 'yóu', 'du lịch · 3+2'], ['你好', 'nǐ', 'hǎo', 'xin chào · 3+3, đọc ní hǎo'], ['考试', 'kǎo', 'shì', 'thi · 3+4'], ['姐姐', 'jiě', 'jie', 'chị gái · 3+nhẹ']]],
  ['Thanh 4 + …', [['汽车', 'qì', 'chē', 'ô tô · 4+1'], ['问题', 'wèn', 'tí', 'vấn đề · 4+2'], ['汉语', 'Hàn', 'yǔ', 'tiếng Hán · 4+3'], ['再见', 'zài', 'jiàn', 'tạm biệt · 4+4'], ['谢谢', 'xiè', 'xie', 'cảm ơn · 4+nhẹ']]],
];
const pa07 = {
  id: 'pa-07', kind: 'pinyin', title: 'Cặp thanh hai âm tiết', titleZh: '双音节声调',
  goal: 'Phần lớn từ tiếng Trung có hai âm tiết. Luyện đủ 20 cặp thanh này là nói tự nhiên lên rõ rệt. Chạm từng ô để nghe, rồi đọc theo.',
  notes: [{ t: 'Cách luyện', d: 'Mỗi nhóm giữ nguyên thanh của âm đầu, đổi thanh âm sau. Nghe, đọc theo, rồi bấm Luyện nghe để thử tai. Nhớ: hai thanh 3 đi liền thì âm đầu đọc thành thanh 2 (你好 ní hǎo); thanh 3 đứng trước thanh khác chỉ hạ thấp, không vòng lên.' }],
  groups: P.map(([name, ws]) => ({ name, items: ws.map(([hz, a, b, h]) => pair(hz, a, b, h)) })),
};
const ER = [['哪儿', 'nǎr', ['nǎ’ér', 'nǎ', 'nàr'], 'ở đâu'], ['这儿', 'zhèr', ['zhè’ér', 'zhè', 'zhēr'], 'ở đây'], ['那儿', 'nàr', ['nǎr', 'nà', 'nà’ér'], 'ở đó'],
  ['一点儿', 'yìdiǎnr', ['yìdiǎn', 'yìdiǎn’ér', 'yídiǎnr'], 'một chút'], ['一会儿', 'yíhuìr', ['yíhuì', 'yìhuìr', 'yíhuì’ér'], 'một lát'], ['玩儿', 'wánr', ['wán', 'wǎnr', 'wán’ér'], 'chơi'],
  ['花儿', 'huār', ['huā', 'huā’ér', 'huàr'], 'hoa'], ['小孩儿', 'xiǎoháir', ['xiǎohái', 'xiǎohái’ér', 'xiàoháir'], 'trẻ con'], ['没事儿', 'méishìr', ['méishì', 'méishì’ér', 'mèishìr'], 'không sao'],
  ['好玩儿', 'hǎowánr', ['hǎowán', 'hàowánr', 'hǎowán’ér'], 'vui, hay']];
const pa08 = {
  id: 'pa-08', kind: 'pinyin', title: 'Âm cuốn lưỡi 儿化', titleZh: '儿化音',
  goal: 'Nhiều từ, nhất là ở miền Bắc Trung Quốc, có thêm “r” ở cuối: 哪儿 nǎr, 一点儿 yìdiǎnr. Chữ 儿 lúc này không đọc thành một âm riêng.',
  notes: [
    { t: 'Đọc thế nào?', d: 'Đọc âm tiết trước như bình thường, đến cuối thì cong đầu lưỡi lên (như chuẩn bị đọc r) ngay trong cùng một hơi. 哪儿 là một âm tiết nǎr, không phải hai âm “nǎ ér”.', ex: [{ zh: '你去哪儿？', py: 'Nǐ qù nǎr?', vi: 'Bạn đi đâu?' }, { zh: '请说慢一点儿。', py: 'Qǐng shuō màn yìdiǎnr.', vi: 'Xin nói chậm một chút.' }] },
    { t: 'Âm cuối bị nuốt', d: 'Vần kết thúc bằng -n hoặc -i thì bỏ âm đó rồi mới cong lưỡi: 一点儿 yìdiǎnr đọc gần “yì diǎr”, 玩儿 wánr gần “wár”, 小孩儿 gần “xiǎo hár”.' },
    { t: 'Có bắt buộc không?', d: 'Người Bắc Kinh dùng rất nhiều. Người miền Nam Trung Quốc và Đài Loan thường bỏ 儿: nói 哪里 nǎlǐ thay 哪儿, 一点 thay 一点儿. Nói kiểu nào cũng được hiểu. Chữ 儿 đứng đầu từ thì vẫn đọc đủ: 儿子 érzi (con trai).', ex: [{ zh: '哪里', py: 'nǎlǐ', vi: 'ở đâu (miền Nam)' }, { zh: '儿子', py: 'érzi', vi: 'con trai' }] },
  ],
  groups: [{ name: 'Nghe và chọn đúng cách đọc', items: ER.map(([hz, py, alt, h]) => ({ k: py, py, say: hz, ex: hz, char: hz[0], alt, h })) }],
};
const tail = '\n  ]\n});\n})();';
const end = t.lastIndexOf('\n  ]\n});');
if (end < 0) throw 'khong thay cuoi file';
const lit = o => '    ' + JSON.stringify(o, null, 2).replace(/\n/g, '\n    ') + ',';
t = t.slice(0, end) + '\n' + lit(pa07) + '\n' + lit(pa08) + t.slice(end);
fs.writeFileSync(f, t);
console.log('ok', pa07.groups.flatMap(g => g.items).map(i => i.py + '[' + i.alt.join('/') + ']').join(' '));
