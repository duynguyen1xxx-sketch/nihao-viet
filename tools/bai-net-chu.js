// Bổ sung khóa Cách viết: nét ghép (net-01), bộ thủ lên 32 (net-03), bài cấu trúc chữ (net-04), bài mẹo Hán Việt (net-05). Chạy 1 lần.
const fs = require('fs'), f = __dirname + '/../data/net.js';
let t = fs.readFileSync(f, 'utf8');
if (t.includes("'net-04'")) { console.log('da co'); process.exit(0); }
const rep = (a, b) => { if (!t.includes(a)) throw 'khong thay: ' + a.slice(0, 60); t = t.replace(a, b); };
const it = (k, h, ch, say) => `        { k: ${JSON.stringify(k)}, h: ${JSON.stringify(h)}, say: ${JSON.stringify(say || ch)}, char: ${JSON.stringify(ch)} },\n`;

rep('Chữ Hán nào cũng ghép từ khoảng 8 nét chính. Chạm từng nét để xem chữ ví dụ được viết ra sao.',
  'Chữ Hán nào cũng ghép từ 8 nét chính và vài nét ghép (nét gập, nét móc). Chạm từng nét để xem chữ ví dụ được viết ra sao.');
rep("        { k: '乚', h: 'Sổ cong móc 竖弯钩', say: '竖弯钩', char: '儿' },\n",
  "        { k: '乚', h: 'Sổ cong móc 竖弯钩', say: '竖弯钩', char: '儿' },\n" +
  it('㇇', 'Ngang phẩy 横撇 héngpiě', '又', '横撇') + it('𠄌', 'Sổ hất 竖提 shùtí', '长', '竖提') +
  it('𡿨', 'Phẩy chấm 撇点 piědiǎn', '女', '撇点') + it('㇂', 'Móc chéo 斜钩 xiégōu', '我', '斜钩') +
  it('㇃', 'Móc nằm 卧钩 wògōu', '心', '卧钩') + it('㇈', 'Ngang gập cong móc 横折弯钩', '九', '横折弯钩'));

const R = [['宀', 'miên: mái nhà · 家 字 安', '家'], ['纟', 'mịch: sợi tơ · 红 给 级', '红'], ['土', 'thổ: đất · 地 在 场', '地'],
  ['灬', 'hỏa (4 chấm): lửa · 热 点 照', '热'], ['心', 'tâm: tim, lòng · 想 意 感', '想'], ['目', 'mục: mắt · 看 眼 睡', '眼'],
  ['⻊', 'túc: chân · 跑 跳 路', '跑'], ['辶', 'sước: bước đi · 这 还 远', '远'], ['门', 'môn: cửa · 问 间 闹', '问'],
  ['月', 'nguyệt / nhục: thân thể · 脸 脚 肚', '脸'], ['贝', 'bối: tiền của · 贵 财 账', '贵'], ['衤', 'y: áo quần · 被 裤 袜', '裤'],
  ['礻', 'thị: thần, lễ · 礼 视 福', '礼'], ['阝', 'phụ / ấp: gò, nơi chốn · 院 那 都', '院'], ['冫', 'băng: lạnh · 冷 冰 凉', '冷'],
  ['车', 'xa: xe · 辆 轮 转', '辆'], ['页', 'hiệt: đầu · 题 顾 颜', '题'], ['犭', 'khuyển: thú vật · 狗 猫 猪', '狗'],
  ['雨', 'vũ: mưa, thời tiết · 雪 雷 零', '雪'], ['刂', 'đao: dao · 别 到 刚', '别']];
rep("        { k: '饣', h: 'thực: ăn · 饭 饿 饱', say: '饭', char: '饭' },\n",
  "        { k: '饣', h: 'thực: ăn · 饭 饿 饱', say: '饭', char: '饭' },\n" + R.map(([k, h, c]) => it(k, h, c)).join(''));
rep('Bộ thủ gợi nghĩa của chữ. Biết bộ 氵 (nước) thì đoán được 河, 海, 洗 đều liên quan đến nước.',
  'Bộ thủ gợi nghĩa của chữ. Biết bộ 氵 (nước) thì đoán được 河, 海, 洗 đều liên quan đến nước. 32 bộ dưới đây có mặt trong phần lớn chữ HSK.');

const S = [['人', 'Chữ đơn 独体字: không tách được · 人 木 大', '人'], ['好', 'Trái – phải 左右: 女 + 子', '好'], ['谢', 'Trái – giữa – phải 左中右: 讠 + 身 + 寸', '谢'],
  ['字', 'Trên – dưới 上下: 宀 + 子', '字'], ['意', 'Trên – giữa – dưới 上中下: 立 + 日 + 心', '意'], ['国', 'Bao kín 全包围: 囗 bao 玉, đóng cửa sau cùng', '国'],
  ['问', 'Bao ba mặt (trên) 上三包围: 门 bao 口', '问'], ['医', 'Bao ba mặt (trái) 左三包围: 匚 bao 矢', '医'], ['这', 'Bao góc trái dưới 左下包围: 辶 viết sau cùng', '这'],
  ['病', 'Bao góc trái trên 左上包围: 疒 viết trước', '病'], ['品', 'Hình chữ 品 品字形: ba phần giống nhau', '品']];
const S2 = [['妈', 'Hình thanh: 女 (nghĩa: phụ nữ) + 马 (âm: mǎ) → mā', '妈'], ['河', '氵 (nghĩa: nước) + 可 (âm: kě) → hé, Hán Việt hà', '河'],
  ['请', '讠 + 青: thỉnh – mời, hỏi · qǐng', '请'], ['清', '氵 + 青: thanh – trong · qīng', '清'], ['情', '忄 + 青: tình – tình cảm · qíng', '情'],
  ['晴', '日 + 青: tình – trời nắng · qíng', '晴'], ['问', 'vấn: hỏi · 问题 vấn đề', '问'], ['准', 'chuẩn · 准备 chuẩn bị', '准'],
  ['注', 'chú · 注意 chú ý', '注'], ['经', 'kinh · 经济 kinh tế', '经']];
const lesson = (o, items) => `    {\n      id: '${o.id}', title: ${JSON.stringify(o.title)}, titleZh: ${JSON.stringify(o.titleZh)},\n      goal: ${JSON.stringify(o.goal)},\n` +
  (o.notes ? `      notes: ${JSON.stringify(o.notes)},\n` : '') + `      items: [\n${items.map(([k, h, c]) => it(k, h, c)).join('')}      ]\n    },\n`;
const net04 = lesson({ id: 'net-04', title: 'Cấu trúc chữ', titleZh: '汉字结构',
  goal: 'Hầu hết chữ Hán ghép từ 2–3 bộ phận theo vài kiểu bố cục. Nhìn ra bố cục thì viết cân ô và nhớ chữ nhanh hơn.',
  notes: [{ t: 'Viết cho cân', d: 'Chữ trái – phải: phần bên trái thường hẹp hơn (好: 女 nhỏ, 子 rộng). Chữ trên – dưới: các phần xếp chồng, mỗi phần dẹt lại. Chữ bao quanh: viết khung trước, ruột sau, riêng 辶 và 廴 viết sau cùng.' }] }, S);
const net05 = lesson({ id: 'net-05', title: 'Mẹo nhớ chữ nhờ Hán Việt', titleZh: '汉越音',
  goal: 'Khoảng 60–70% từ vựng tiếng Việt có gốc Hán. Biết âm Hán Việt của chữ là đoán được nghĩa rất nhiều từ tiếng Trung.',
  notes: [
    { t: 'Từ Hán Việt quen thuộc', d: 'Nhiều từ tiếng Trung đọc theo Hán Việt là ra ngay nghĩa tiếng Việt. Mỗi từ trong app đều có dòng Hán Việt để tra.', ex: [{ zh: '学生', py: 'xuésheng', vi: 'học sinh' }, { zh: '电话', py: 'diànhuà', vi: 'điện thoại' }, { zh: '问题', py: 'wèntí', vi: 'vấn đề' }, { zh: '同意', py: 'tóngyì', vi: 'đồng ý' }] },
    { t: 'Chữ hình thanh: một phần chỉ nghĩa, một phần chỉ âm', d: 'Khoảng 80% chữ Hán là chữ hình thanh. Bộ thủ cho biết nghĩa, phần còn lại gợi cách đọc. Các chữ cùng phần chỉ âm thường đọc gần nhau cả tiếng Trung lẫn Hán Việt: 青 → 请 清 情 晴.' },
    { t: 'Cẩn thận “bạn giả”', d: 'Có từ Hán Việt nghe quen nhưng nghĩa đã khác. Luôn xem nghĩa tiếng Việt trong bài, đừng chỉ đoán.', ex: [{ zh: '新闻', py: 'xīnwén', vi: 'tin tức (không phải “tân văn”)' }, { zh: '爱人', py: 'àirén', vi: 'vợ hoặc chồng (không phải “người yêu”)' }, { zh: '手机', py: 'shǒujī', vi: 'điện thoại di động (Hán Việt: thủ cơ)' }] },
    { t: 'Âm khác, đừng đọc theo Hán Việt', d: 'Hán Việt giúp hiểu nghĩa, không giúp phát âm. 学 Hán Việt là “học” nhưng đọc xué. Luôn nghe và đọc theo pinyin.' },
  ] }, S2);
const end = t.lastIndexOf('  ]\n});');
t = t.slice(0, end) + net04 + net05 + t.slice(end);
rep("desc: 'Các nét cơ bản, quy tắc thứ tự nét và bộ thủ hay gặp.'", "desc: 'Các nét cơ bản và nét ghép, quy tắc thứ tự nét, cấu trúc chữ, 32 bộ thủ hay gặp và mẹo nhớ chữ nhờ âm Hán Việt.'");
fs.writeFileSync(f, t);
console.log('ok');
