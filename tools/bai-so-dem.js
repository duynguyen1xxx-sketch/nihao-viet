// Chèn bài hsk1-03b "Số lớn, tiền và số điện thoại" vào data/hsk1.js, ngay sau hsk1-03. Chạy 1 lần.
const fs = require('fs'), f = __dirname + '/../data/hsk1.js';
let t = fs.readFileSync(f, 'utf8');
if (t.includes("id: 'hsk1-03b'")) { console.log('da co'); process.exit(0); }
const V = (hz, py, vi, hv, zh, epy, evi) => ({ hz, py, vi, hv, ex: { zh, py: epy, vi: evi } });
const bai = {
  id: 'hsk1-03b', title: 'Số lớn, tiền và số điện thoại', titleZh: '一百、一千、一万', video: null,
  goal: 'Đọc số từ 0 đến hàng vạn, phân biệt 二 và 两, đọc giá tiền và số điện thoại.',
  vocab: [
    V('零', 'líng', 'số không', 'linh', '一百零五', 'yìbǎi líng wǔ', 'một trăm linh năm'),
    V('百', 'bǎi', 'trăm', 'bách', '三百个学生', 'sānbǎi ge xuésheng', 'ba trăm học sinh'),
    V('千', 'qiān', 'nghìn', 'thiên', '两千块', 'liǎngqiān kuài', 'hai nghìn tệ'),
    V('万', 'wàn', 'vạn, mười nghìn', 'vạn', '一万块', 'yíwàn kuài', 'mười nghìn tệ'),
    V('两', 'liǎng', 'hai (đi với lượng từ)', 'lưỡng', '我有两个孩子。', 'Wǒ yǒu liǎng ge háizi.', 'Tôi có hai đứa con.'),
    V('第', 'dì', 'thứ (số thứ tự)', 'đệ', '这是我第一次来中国。', 'Zhè shì wǒ dì-yī cì lái Zhōngguó.', 'Đây là lần đầu tôi đến Trung Quốc.'),
    V('元', 'yuán', 'đồng tệ (chữ viết)', 'nguyên', '一共八十元。', 'Yígòng bāshí yuán.', 'Tổng cộng tám mươi tệ.'),
    V('毛', 'máo', 'hào (1/10 tệ, nói)', 'mao', '三块五毛', 'sān kuài wǔ máo', 'ba tệ năm hào'),
    V('号码', 'hàomǎ', 'số (điện thoại, phòng…)', 'hiệu mã', '你的电话号码是多少？', 'Nǐ de diànhuà hàomǎ shì duōshao?', 'Số điện thoại của bạn là bao nhiêu?'),
    V('手机', 'shǒujī', 'điện thoại di động', 'thủ cơ', '我的手机没电了。', 'Wǒ de shǒujī méi diàn le.', 'Điện thoại tôi hết pin rồi.'),
    V('半', 'bàn', 'rưỡi, một nửa', 'bán', '两块半', 'liǎng kuài bàn', 'hai tệ rưỡi'),
  ],
  grammar: [
    { point: '百, 千, 万 và số 0', explain: 'Ghép từ lớn đến nhỏ như tiếng Việt: 三百五十 = 350. Chữ số 0 ở giữa đọc là 零: 一百零五 = 105. Người Trung Quốc đếm theo vạn (万 = 10.000), không theo nghìn: 十万 = 100.000, 一百万 = 1.000.000. Trước 百, 千, 万 thường nói 一: 一百, không nói 百 một mình.', examples: [
      { zh: '我们学校有一千二百个学生。', py: 'Wǒmen xuéxiào yǒu yìqiān èrbǎi ge xuésheng.', vi: 'Trường chúng tôi có 1.200 học sinh.' },
      { zh: '这个电脑五千八百块。', py: 'Zhège diànnǎo wǔqiān bābǎi kuài.', vi: 'Cái máy tính này 5.800 tệ.' }] },
    { point: '二 hay 两', explain: 'Đếm số, số thứ tự, số điện thoại, số trong 十二, 二十 thì dùng 二. Trước lượng từ (个, 本, 块…) nói "hai cái, hai quyển" thì dùng 两. Trước 百, 千, 万 dùng được cả hai, nói 两 tự nhiên hơn.', examples: [
      { zh: '我买两本书。', py: 'Wǒ mǎi liǎng běn shū.', vi: 'Tôi mua hai quyển sách.' },
      { zh: '今天是二月二号。', py: 'Jīntiān shì èr yuè èr hào.', vi: 'Hôm nay là ngày 2 tháng 2.' }] },
    { point: 'Đọc giá tiền và số điện thoại', explain: 'Nói giá dùng 块 (= 元) và 毛 (= 角, 1/10 tệ): 3,50 tệ là 三块五 (bỏ được 毛 ở cuối). Giá trên bảng thường viết 元. Số điện thoại đọc từng chữ số, và số 1 đọc là yāo cho khỏi nhầm với 7 (qī): 138 đọc là yāo sān bā. Mẹo đi chợ: người Trung Quốc ra số bằng một bàn tay. 6 = ngón cái và ngón út, 7 = chụm ba đầu ngón, 8 = ngón cái và ngón trỏ (hình chữ L), 9 = ngón trỏ cong, 10 = nắm tay hoặc bắt chéo hai ngón trỏ. Đừng giơ hai tay như người Việt.', examples: [
      { zh: '一杯茶十二块五。', py: 'Yì bēi chá shí\'èr kuài wǔ.', vi: 'Một cốc trà 12,5 tệ.' },
      { zh: '我的手机号码是一三八…', py: 'Wǒ de shǒujī hàomǎ shì yāo sān bā …', vi: 'Số điện thoại của tôi là 138…' }] },
  ],
  dialogue: [
    { who: 'Lan', zh: '这个杯子多少钱？', py: 'Zhège bēizi duōshao qián?', vi: 'Cái cốc này bao nhiêu tiền?' },
    { who: '老板', zh: '二十八块五。', py: 'Èrshíbā kuài wǔ.', vi: 'Hai mươi tám tệ rưỡi.' },
    { who: 'Lan', zh: '我要两个，一共多少钱？', py: 'Wǒ yào liǎng ge, yígòng duōshao qián?', vi: 'Tôi lấy hai cái, tổng cộng bao nhiêu?' },
    { who: '老板', zh: '一共五十七块。', py: 'Yígòng wǔshíqī kuài.', vi: 'Tổng cộng năm mươi bảy tệ.' },
    { who: 'Lan', zh: '我第一次来，可以给我你的电话号码吗？', py: 'Wǒ dì-yī cì lái, kěyǐ gěi wǒ nǐ de diànhuà hàomǎ ma?', vi: 'Tôi đến lần đầu, cho tôi số điện thoại của anh được không?' },
    { who: '老板', zh: '可以，一三九，零五二七，六六八八。', py: 'Kěyǐ, yāo sān jiǔ, líng wǔ èr qī, liù liù bā bā.', vi: 'Được, 139 0527 6688.' },
    { who: 'Lan', zh: '一三九零五二七六六八八，对吗？', py: 'Yāo sān jiǔ líng wǔ èr qī liù liù bā bā, duì ma?', vi: '13905276688, đúng không?' },
    { who: '老板', zh: '对！欢迎下次再来。', py: 'Duì! Huānyíng xià cì zài lái.', vi: 'Đúng! Lần sau lại đến nhé.' },
  ],
  write: ['百', '千', '万', '两', '零', '第'],
};
const mark = "  {\n    id: 'hsk1-04'";
if (!t.includes(mark)) throw 'khong thay hsk1-04';
const js = JSON.stringify(bai, null, 2).replace(/^/gm, '  ').replace(/"([a-zA-Z]+)":/g, '$1:');
t = t.replace(mark, js.trimStart().replace(/^/, '  ') + ',\n' + mark);
t = t.replace('trong 14 bài: chào hỏi, số đếm,', 'trong 15 bài: chào hỏi, số đếm, tiền và số điện thoại,');
fs.writeFileSync(f, t);
console.log('ok');
