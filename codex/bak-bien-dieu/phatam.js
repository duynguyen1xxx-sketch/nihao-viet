/* Khóa 0: Phát âm pinyin (Claude soạn) */
(() => {
const T = (base, hz, i) => ({ k: base[i], py: base[i], say: hz[i], ex: hz[i], alt: base.filter((_, j) => j !== i) });
const tone = (base, hz) => base.map((_, i) => T(base, hz, i));
(window.ZH = window.ZH || { levels: [] }).levels.push({
  id: 'phatam', order: 1, icon: '音', color: '#1E9E5A',
  title: 'Nhập môn – Phát âm Pinyin',
  desc: 'Thanh điệu, thanh mẫu, vận mẫu, biến điệu, cặp thanh và âm 儿化. Nền tảng để nói chuẩn ngay từ đầu.',
  lessons: [
    {
      id: 'pa-01', kind: 'tones', title: '4 thanh điệu', titleZh: '四个声调',
      goal: 'Phân biệt 4 thanh và thanh nhẹ. Cùng âm “ma” nhưng đổi thanh là đổi nghĩa: mẹ, cây gai, con ngựa, mắng.',
      notes: [
        { t: 'Mẹo cho người Việt', d: 'Thanh 1 giống thanh ngang nhưng đẩy giọng cao hơn. Thanh 2 gần dấu sắc. Thanh 3 gần dấu hỏi: hạ thấp rồi mới lên. Thanh 4 như hô khẩu lệnh: cao rơi thẳng xuống, dứt khoát. Thanh nhẹ đọc ngắn, nhẹ, không dấu.' },
        { t: 'Thanh nhẹ (轻声)', d: 'Không ghi dấu, đọc lướt nhanh.', ex: [{ zh: '妈妈', py: 'māma', vi: 'mẹ' }, { zh: '你们好吗？', py: 'Nǐmen hǎo ma?', vi: 'Các bạn khỏe không?' }] },
      ],
      groups: [
        { name: 'Luyện ma – mà – mã', items: tone(['mā', 'má', 'mǎ', 'mà'], ['妈', '麻', '马', '骂']).map((x, i) => ({ ...x, h: ['mẹ', 'cây gai', 'con ngựa', 'mắng'][i] })) },
        { name: 'Luyện bā – bá – bǎ – bà', items: tone(['bā', 'bá', 'bǎ', 'bà'], ['八', '拔', '把', '爸']).map((x, i) => ({ ...x, h: ['số 8', 'nhổ', 'cầm', 'bố'][i] })) },
        { name: 'Luyện yī – yí – yǐ – yì', items: tone(['yī', 'yí', 'yǐ', 'yì'], ['衣', '姨', '椅', '亿']).map((x, i) => ({ ...x, h: ['áo', 'dì', 'ghế', 'trăm triệu'][i] })) },
        { name: 'Luyện tāng – táng – tǎng – tàng', items: tone(['tāng', 'táng', 'tǎng', 'tàng'], ['汤', '糖', '躺', '烫']).map((x, i) => ({ ...x, h: ['canh', 'đường', 'nằm', 'bỏng'][i] })) },
      ]
    },
    {
      id: 'pa-02', kind: 'pinyin', title: 'Thanh mẫu (phụ âm đầu)', titleZh: '声母',
      goal: '21 phụ âm đầu. Chú ý cặp bật hơi (p, t, k, q, ch, c) và nhóm uốn lưỡi (zh, ch, sh, r) mà tiếng Việt không có.',
      notes: [{ t: 'Bật hơi là gì?', d: 'Đặt tờ giấy trước miệng. Đọc p, t, k, q, ch, c thì tờ giấy phải rung vì luồng hơi mạnh. Đọc b, d, g, j, zh, z thì gần như không rung.' }],
      groups: [
        { name: 'Âm môi', items: [
          { k: 'b', ex: '爸', py: 'bà', say: '爸', h: 'như “p” Việt, không bật hơi' },
          { k: 'p', ex: '怕', py: 'pà', say: '怕', h: '“p” bật hơi mạnh' },
          { k: 'm', ex: '妈', py: 'mā', say: '妈', h: 'như “m”' },
          { k: 'f', ex: '发', py: 'fā', say: '发', h: 'như “ph”' }] },
        { name: 'Âm đầu lưỡi', items: [
          { k: 'd', ex: '大', py: 'dà', say: '大', h: 'như “t” Việt, không bật hơi' },
          { k: 't', ex: '他', py: 'tā', say: '他', h: 'như “th” Việt, bật hơi' },
          { k: 'n', ex: '你', py: 'nǐ', say: '你', h: 'như “n”' },
          { k: 'l', ex: '来', py: 'lái', say: '来', h: 'như “l”' }] },
        { name: 'Âm cuống lưỡi', items: [
          { k: 'g', ex: '哥', py: 'gē', say: '哥', h: 'như “c/k”, không bật hơi' },
          { k: 'k', ex: '课', py: 'kè', say: '课', h: '“kh” bật hơi' },
          { k: 'h', ex: '好', py: 'hǎo', say: '好', h: 'giữa “h” và “kh”' }] },
        { name: 'Âm mặt lưỡi', items: [
          { k: 'j', ex: '鸡', py: 'jī', say: '鸡', h: 'như “ch” Việt, không bật hơi' },
          { k: 'q', ex: '七', py: 'qī', say: '七', h: '“ch” bật hơi' },
          { k: 'x', ex: '西', py: 'xī', say: '西', h: 'như “x” Việt, mặt lưỡi' }] },
        { name: 'Âm uốn lưỡi', items: [
          { k: 'zh', ex: '知', py: 'zhī', say: '知', h: '“tr” uốn lưỡi, không bật hơi' },
          { k: 'ch', ex: '吃', py: 'chī', say: '吃', h: '“tr” uốn lưỡi, bật hơi' },
          { k: 'sh', ex: '是', py: 'shì', say: '是', h: '“s” uốn lưỡi' },
          { k: 'r', ex: '热', py: 'rè', say: '热', h: 'uốn lưỡi, gần “r/gi” nhẹ' }] },
        { name: 'Âm đầu lưỡi trước', items: [
          { k: 'z', ex: '字', py: 'zì', say: '字', h: '“ch” đầu lưỡi (như “tz”)' },
          { k: 'c', ex: '菜', py: 'cài', say: '菜', h: '“ts” bật hơi' },
          { k: 's', ex: '四', py: 'sì', say: '四', h: 'như “x” Việt' }] },
      ]
    },
    {
      id: 'pa-03', kind: 'pinyin', title: 'Vận mẫu (vần)', titleZh: '韵母',
      goal: 'Các vần đơn, vần kép và vần mũi. Chú ý ü (môi tròn như “u” nhưng lưỡi đọc “i”) và cặp -n / -ng.',
      notes: [
        { t: 'Vần viết gọn: iu, ui, un', d: 'Ba vần này viết rút gọn nhưng đọc đủ: iu là iou (六 liù ≈ “liêu”), ui là uei (对 duì ≈ “tuây”), un là uen (春 chūn ≈ “truân”). Đứng một mình thì viết đủ: you, wei, wen. Đọc theo mặt chữ thành “liu”, “tui” là sai.', ex: [{ zh: '六', py: 'liù', vi: 'sáu' }, { zh: '对', py: 'duì', vi: 'đúng' }, { zh: '春', py: 'chūn', vi: 'mùa xuân' }] },
        { t: 'Dấu nháy ’ tách âm tiết', d: 'Khi âm tiết sau bắt đầu bằng a, o, e mà dễ đọc dính vào âm trước, pinyin đặt dấu nháy: Xī’ān (西安, 2 âm tiết) khác xiān (先, 1 âm tiết); nǚ’ér (女儿); Tiān’ānmén.', ex: [{ zh: '西安', py: 'Xī’ān', vi: 'Tây An' }, { zh: '女儿', py: 'nǚ’ér', vi: 'con gái' }] },
        { t: 'Quy tắc viết', d: 'Không có phụ âm đầu thì i → yi, u → wu, ü → yu. Sau j, q, x thì ü bỏ hai chấm: ju, qu, xu (vẫn đọc là ü).' },
        { t: 'e đọc thế nào?', d: '“e” đứng một mình đọc gần “ơ” của tiếng Việt (饿 è). Trong ie, üe thì đọc như “ê”.' },
      ],
      groups: [
        { name: 'Vần đơn', items: [
          { k: 'a', ex: '八', py: 'bā', say: '八', h: '“a”' }, { k: 'o', ex: '我', py: 'wǒ', say: '我', h: '“ua/uô”' },
          { k: 'e', ex: '饿', py: 'è', say: '饿', h: 'gần “ơ”' }, { k: 'i', ex: '一', py: 'yī', say: '一', h: '“i”' },
          { k: 'u', ex: '五', py: 'wǔ', say: '五', h: '“u”' }, { k: 'ü', ex: '鱼', py: 'yú', say: '鱼', h: 'môi tròn đọc “i”' }] },
        { name: 'Vần kép', items: [
          { k: 'ai', ex: '爱', py: 'ài', say: '爱', h: '“ai”' }, { k: 'ei', ex: '黑', py: 'hēi', say: '黑', h: '“ây”' },
          { k: 'ao', ex: '好', py: 'hǎo', say: '好', h: '“ao”' }, { k: 'ou', ex: '口', py: 'kǒu', say: '口', h: '“âu”' },
          { k: 'er', ex: '二', py: 'èr', say: '二', h: '“ơ” cong lưỡi' }] },
        { name: 'Vần mũi -n / -ng', items: [
          { k: 'an', ex: '安', py: 'ān', say: '安', h: '“an”' }, { k: 'ang', ex: '忙', py: 'máng', say: '忙', h: '“ang”' },
          { k: 'en', ex: '门', py: 'mén', say: '门', h: '“ân”' }, { k: 'eng', ex: '冷', py: 'lěng', say: '冷', h: '“âng”' },
          { k: 'ong', ex: '红', py: 'hóng', say: '红', h: '“ung”' }] },
        { name: 'Vần bắt đầu bằng i', items: [
          { k: 'ia', ex: '家', py: 'jiā', say: '家', h: '“ia”' }, { k: 'ie', ex: '谢', py: 'xiè', say: '谢', h: '“iê”' },
          { k: 'iao', ex: '小', py: 'xiǎo', say: '小', h: '“eo”' }, { k: 'iu', ex: '六', py: 'liù', say: '六', h: '“iêu”' },
          { k: 'ian', ex: '天', py: 'tiān', say: '天', h: '“iên”' }, { k: 'in', ex: '心', py: 'xīn', say: '心', h: '“in”' },
          { k: 'iang', ex: '想', py: 'xiǎng', say: '想', h: '“iang”' }, { k: 'ing', ex: '听', py: 'tīng', say: '听', h: '“inh”' },
          { k: 'iong', ex: '用', py: 'yòng', say: '用', h: '“iung”' }] },
        { name: 'Vần bắt đầu bằng u / ü', items: [
          { k: 'ua', ex: '花', py: 'huā', say: '花', h: '“oa”' }, { k: 'uo', ex: '多', py: 'duō', say: '多', h: '“ua”' },
          { k: 'uai', ex: '快', py: 'kuài', say: '快', h: '“oai”' }, { k: 'ui', ex: '对', py: 'duì', say: '对', h: '“uây”' },
          { k: 'uan', ex: '晚', py: 'wǎn', say: '晚', h: '“oan”' }, { k: 'un', ex: '春', py: 'chūn', say: '春', h: '“uân”' },
          { k: 'uang', ex: '黄', py: 'huáng', say: '黄', h: '“oang”' }, { k: 'ueng', ex: '翁', py: 'wēng', say: '翁', h: '“uâng”, chỉ đứng một mình, viết weng' }, { k: 'üe', ex: '学', py: 'xué', say: '学', h: '“uê” môi tròn' },
          { k: 'üan', ex: '远', py: 'yuǎn', say: '远', h: '“oen” môi tròn' }, { k: 'ün', ex: '云', py: 'yún', say: '云', h: '“uyn”' }] },
      ]
    },
    {
      id: 'pa-04', kind: 'pinyin', title: 'Biến điệu & phân biệt âm khó', titleZh: '变调',
      goal: 'Ba quy tắc đổi thanh hay gặp nhất, và luyện tai với các cặp âm dễ nhầm.',
      notes: [
        { t: 'Hai thanh 3 đi liền', d: 'Thanh 3 đứng trước thanh 3 thì đọc thành thanh 2. Vẫn viết là nǐ hǎo nhưng đọc “ní hǎo”.', ex: [{ zh: '你好', py: 'nǐ hǎo → ní hǎo', vi: 'xin chào' }, { zh: '很好', py: 'hěn hǎo → hén hǎo', vi: 'rất tốt' }] },
        { t: 'Thanh 3 đọc nửa', d: 'Thanh 3 chỉ đọc đủ “xuống rồi lên” khi đứng một mình hoặc cuối câu. Đứng trước thanh 1, 2, 4 hay thanh nhẹ thì chỉ hạ thấp xuống, không vòng lên (半三声). Người Việt hay đọc thành dấu hỏi đầy đủ nên nghe nặng nề.', ex: [{ zh: '老师', py: 'lǎoshī', vi: 'thầy giáo (lǎo chỉ hạ thấp)' }, { zh: '很忙', py: 'hěn máng', vi: 'rất bận' }, { zh: '考试', py: 'kǎoshì', vi: 'thi' }] },
        { t: '不 (bù)', d: 'Đứng trước thanh 4 thì đọc thành bú.', ex: [{ zh: '不是', py: 'bù shì → bú shì', vi: 'không phải' }, { zh: '不要', py: 'bù yào → bú yào', vi: 'không cần' }] },
        { t: '一 (yī)', d: 'Trước thanh 4 đọc yí. Trước thanh 1, 2, 3 đọc yì. Đếm số hoặc đứng cuối thì giữ yī.', ex: [{ zh: '一个', py: 'yī gè → yí gè', vi: 'một cái' }, { zh: '一天', py: 'yī tiān → yì tiān', vi: 'một ngày' }] },
      ],
      groups: [
        { name: 'Nghe và phân biệt', items: [
          { k: 'zhī', ex: '知', py: 'zhī', say: '知', alt: ['jī', 'zī', 'chī'], h: 'biết' }, { k: 'jī', ex: '鸡', py: 'jī', say: '鸡', alt: ['zhī', 'qī', 'zī'], h: 'gà' },
          { k: 'zì', ex: '字', py: 'zì', say: '字', alt: ['zhì', 'jì', 'cì'], h: 'chữ' }, { k: 'shì', ex: '是', py: 'shì', say: '是', alt: ['sì', 'xì', 'rì'], h: 'là' },
          { k: 'sì', ex: '四', py: 'sì', say: '四', alt: ['shì', 'xì', 'shí'], h: 'bốn' }, { k: 'shí', ex: '十', py: 'shí', say: '十', alt: ['sì', 'shì', 'xí'], h: 'mười' },
          { k: 'qù', ex: '去', py: 'qù', say: '去', alt: ['chù', 'jù', 'xù'], h: 'đi' }, { k: 'chī', ex: '吃', py: 'chī', say: '吃', alt: ['qī', 'zhī', 'cī'], h: 'ăn' },
          { k: 'lǜ', ex: '绿', py: 'lǜ', say: '绿', alt: ['lù', 'nǚ', 'lì'], h: 'xanh lá' }, { k: 'nǚ', ex: '女', py: 'nǚ', say: '女', alt: ['nǔ', 'lǚ', 'nǐ'], h: 'nữ' },
          { k: 'chuán', ex: '船', py: 'chuán', say: '船', alt: ['chuáng', 'quán', 'zhuǎn'], h: 'thuyền' }, { k: 'chuáng', ex: '床', py: 'chuáng', say: '床', alt: ['chuán', 'zhuàng', 'qiáng'], h: 'giường' }] },
      ]
    },
    {
      id: 'pa-05', kind: 'pinyin', title: 'Âm khó: zh ch sh r · z c s · j q x', titleZh: '难发的音',
      goal: 'Ba nhóm âm người Việt hay đọc lẫn với nhau. Học vị trí lưỡi cho từng nhóm, rồi luyện tai bằng các cặp âm dễ nhầm.',
      notes: [
        { t: '① Nhóm uốn lưỡi zh · ch · sh · r', d: 'Cong đầu lưỡi lên, chạm (zh, ch) hoặc gần chạm (sh, r) phần vòm cứng ngay sau lợi răng trên. Môi hơi tròn. zh giống “tr” đọc nặng kiểu miền Nam nhưng không bật hơi. ch là zh cộng luồng hơi mạnh. sh giống “s” uốn lưỡi. r là sh nhưng rung dây thanh: đọc gần như “r” nhẹ, lưỡi không rung.', ex: [
          { zh: '知道', py: 'zhīdào', vi: 'biết' }, { zh: '吃饭', py: 'chī fàn', vi: 'ăn cơm' }, { zh: '老师', py: 'lǎoshī', vi: 'giáo viên' }, { zh: '日本', py: 'Rìběn', vi: 'Nhật Bản' }] },
        { t: '② zhi · chi · shi · ri: chữ “i” không đọc là “i”', d: 'Sau zh, ch, sh, r thì i chỉ là cách viết: giữ nguyên lưỡi cong và kéo dài phụ âm, nghe gần “ư” uốn lưỡi. 知 zhī ≈ “trư”, 是 shì ≈ “sư”. Đọc “tri”, “si” là sai.', ex: [
          { zh: '是', py: 'shì', vi: 'là (≈ “sư” uốn lưỡi)' }, { zh: '十', py: 'shí', vi: 'mười' }] },
        { t: '③ Nhóm đầu lưỡi thẳng z · c · s', d: 'Lưỡi để thẳng, đầu lưỡi chạm mặt sau răng cửa trên, không cong. z ≈ “ch” bật ra từ đầu lưỡi (như “tz” trong pizza), c ≈ “ts” có hơi mạnh, s ≈ “x” tiếng Việt. Sau z, c, s thì i cũng đọc gần “ư”: 字 zì ≈ “chư”, 四 sì ≈ “xư”.', ex: [
          { zh: '写字', py: 'xiě zì', vi: 'viết chữ' }, { zh: '一次', py: 'yí cì', vi: 'một lần' }, { zh: '四', py: 'sì', vi: 'bốn' }] },
        { t: '④ Nhóm mặt lưỡi j · q · x', d: 'Đầu lưỡi tì vào răng cửa dưới, mặt lưỡi áp lên vòm, môi bẹt như đang cười. j ≈ “ch” Việt, q ≈ “ch” bật hơi, x ≈ “x” nhẹ, hơi “xi”. Nhóm này chỉ đi với i và ü. Vì thế ju, qu, xu thực chất là jü, qü, xü, đọc môi tròn.', ex: [
          { zh: '鸡', py: 'jī', vi: 'gà' }, { zh: '七', py: 'qī', vi: 'bảy' }, { zh: '去', py: 'qù', vi: 'đi' }, { zh: '学习', py: 'xuéxí', vi: 'học tập' }] },
        { t: 'Mẹo tự kiểm', d: 'Soi gương: zh, ch, sh thấy mặt dưới lưỡi, z, c, s thì không. Cầm tờ giấy trước miệng: ch, c, q phải thổi rung giấy, zh, z, j thì không.' },
      ],
      groups: [
        { name: 'zh – z – j', items: [
          { k: 'zhī', ex: '知', py: 'zhī', say: '知', alt: ['zī', 'jī'], h: 'biết' }, { k: 'zī', ex: '资', py: 'zī', say: '资', alt: ['zhī', 'jī'], h: 'vốn' }, { k: 'jī', ex: '鸡', py: 'jī', say: '鸡', alt: ['zhī', 'zī'], h: 'gà' },
          { k: 'zhāng', ex: '张', py: 'zhāng', say: '张', alt: ['zāng', 'jiāng'], h: 'họ Trương' }, { k: 'zāng', ex: '脏', py: 'zāng', say: '脏', alt: ['zhāng', 'jiāng'], h: 'bẩn' }, { k: 'jiāng', ex: '江', py: 'jiāng', say: '江', alt: ['zhāng', 'zāng'], h: 'sông' }] },
        { name: 'ch – c – q', items: [
          { k: 'chí', ex: '迟', py: 'chí', say: '迟', alt: ['cí', 'qí'], h: 'muộn' }, { k: 'cí', ex: '词', py: 'cí', say: '词', alt: ['chí', 'qí'], h: 'từ ngữ' }, { k: 'qí', ex: '骑', py: 'qí', say: '骑', alt: ['chí', 'cí'], h: 'cưỡi' },
          { k: 'chūn', ex: '春', py: 'chūn', say: '春', alt: ['cūn', 'qūn'], h: 'mùa xuân' }, { k: 'cūn', ex: '村', py: 'cūn', say: '村', alt: ['chūn', 'qūn'], h: 'làng' }] },
        { name: 'sh – s – x', items: [
          { k: 'shī', ex: '诗', py: 'shī', say: '诗', alt: ['sī', 'xī'], h: 'thơ' }, { k: 'sī', ex: '丝', py: 'sī', say: '丝', alt: ['shī', 'xī'], h: 'tơ' }, { k: 'xī', ex: '西', py: 'xī', say: '西', alt: ['shī', 'sī'], h: 'tây' },
          { k: 'shān', ex: '山', py: 'shān', say: '山', alt: ['sān', 'xiān'], h: 'núi' }, { k: 'sān', ex: '三', py: 'sān', say: '三', alt: ['shān', 'xiān'], h: 'ba' }, { k: 'shǎo', ex: '少', py: 'shǎo', say: '少', alt: ['xiǎo', 'sǎo'], h: 'ít' }, { k: 'xiǎo', ex: '小', py: 'xiǎo', say: '小', alt: ['shǎo', 'sǎo'], h: 'nhỏ' }] },
        { name: 'r – l', items: [
          { k: 'rè', ex: '热', py: 'rè', say: '热', alt: ['lè', 'yè'], h: 'nóng' }, { k: 'lè', ex: '乐', py: 'lè', say: '乐', alt: ['rè', 'yè'], h: 'vui' },
          { k: 'ròu', ex: '肉', py: 'ròu', say: '肉', alt: ['lòu', 'yòu'], h: 'thịt' }, { k: 'lù', ex: '路', py: 'lù', say: '路', alt: ['rù', 'nù'], h: 'đường' }] },
      ]
    },
    {
      id: 'pa-06', kind: 'pinyin', title: 'Bảng ghép vần pinyin', titleZh: '拼音表',
      goal: 'Tiếng Trung không có bảng chữ cái như tiếng Việt. Thay vào đó là bảng pinyin: phụ âm đầu ghép với vần và thanh. Chạm từng ô để nghe, chạm chữ Hán để xem cách viết.',
      notes: [{ t: 'Đọc một âm tiết', d: 'Âm tiết = phụ âm đầu + vần + thanh. Ví dụ: h + ǎo = hǎo (好). Dấu thanh đặt trên nguyên âm chính theo thứ tự ưu tiên a > o > e > i/u. Riêng iu, ui thì dấu đặt trên chữ đứng sau: liù, duì.' }],
      groups: [
        ['b', '八bā 白bái 北běi 包bāo 笔bǐ 不bù'], ['p', '怕pà 朋péng 跑pǎo 票piào 皮pí'], ['m', '妈mā 买mǎi 没méi 米mǐ 名míng'],
        ['f', '发fā 饭fàn 飞fēi 房fáng 服fú'], ['d', '大dà 都dōu 点diǎn 多duō 东dōng'], ['t', '他tā 太tài 天tiān 听tīng 头tóu'],
        ['n', '你nǐ 男nán 年nián 牛niú 女nǚ'], ['l', '来lái 老lǎo 冷lěng 六liù 绿lǜ'], ['g', '哥gē 给gěi 高gāo 工gōng 国guó'],
        ['k', '看kàn 开kāi 口kǒu 快kuài 课kè'], ['h', '好hǎo 喝hē 很hěn 花huā 回huí'], ['j', '家jiā 叫jiào 今jīn 九jiǔ 句jù'],
        ['q', '七qī 钱qián 请qǐng 去qù 全quán'], ['x', '西xī 小xiǎo 谢xiè 新xīn 学xué'], ['zh', '这zhè 中zhōng 住zhù 找zhǎo 知zhī'],
        ['ch', '吃chī 茶chá 车chē 出chū 床chuáng'], ['sh', '是shì 书shū 水shuǐ 谁shéi 上shàng'], ['r', '人rén 热rè 日rì 肉ròu 让ràng'],
        ['z', '字zì 在zài 坐zuò 走zǒu 早zǎo'], ['c', '菜cài 从cóng 错cuò 次cì 餐cān'], ['s', '四sì 三sān 岁suì 送sòng 色sè'],
        ['không phụ âm đầu', '安ān 饿è 爱ài 一yī 我wǒ 鱼yú'],
      ].map(([name, s]) => ({ name: name.length < 3 ? 'Phụ âm ' + name : 'Vần đứng một mình', items: s.split(' ').map(x => ({ k: x.slice(1), ex: x[0], py: x.slice(1), say: x[0], char: x[0] })) })),
    },
    {
      "id": "pa-07",
      "kind": "pinyin",
      "title": "Cặp thanh hai âm tiết",
      "titleZh": "双音节声调",
      "goal": "Phần lớn từ tiếng Trung có hai âm tiết. Luyện đủ 20 cặp thanh này là nói tự nhiên lên rõ rệt. Chạm từng ô để nghe, rồi đọc theo.",
      "notes": [
        {
          "t": "Cách luyện",
          "d": "Mỗi nhóm giữ nguyên thanh của âm đầu, đổi thanh âm sau. Nghe, đọc theo, rồi bấm Luyện nghe để thử tai. Nhớ: hai thanh 3 đi liền thì âm đầu đọc thành thanh 2 (你好 ní hǎo); thanh 3 đứng trước thanh khác chỉ hạ thấp, không vòng lên."
        }
      ],
      "groups": [
        {
          "name": "Thanh 1 + …",
          "items": [
            {
              "k": "fēijī",
              "py": "fēijī",
              "say": "飞机",
              "ex": "飞机",
              "char": "飞",
              "alt": [
                "féijī",
                "fēijí",
                "fěijǐ"
              ],
              "h": "máy bay · 1+1"
            },
            {
              "k": "Zhōngguó",
              "py": "Zhōngguó",
              "say": "中国",
              "ex": "中国",
              "char": "中",
              "alt": [
                "Zhóngguó",
                "Zhōngguǒ",
                "Zhǒngguò"
              ],
              "h": "Trung Quốc · 1+2"
            },
            {
              "k": "qiānbǐ",
              "py": "qiānbǐ",
              "say": "铅笔",
              "ex": "铅笔",
              "char": "铅",
              "alt": [
                "qiánbǐ",
                "qiānbì",
                "qiǎnbī"
              ],
              "h": "bút chì · 1+3"
            },
            {
              "k": "shēngrì",
              "py": "shēngrì",
              "say": "生日",
              "ex": "生日",
              "char": "生",
              "alt": [
                "shéngrì",
                "shēngrī",
                "shěngrí"
              ],
              "h": "sinh nhật · 1+4"
            },
            {
              "k": "māma",
              "py": "māma",
              "say": "妈妈",
              "ex": "妈妈",
              "char": "妈",
              "alt": [
                "máma",
                "māmā",
                "mǎma"
              ],
              "h": "mẹ · 1+nhẹ"
            }
          ]
        },
        {
          "name": "Thanh 2 + …",
          "items": [
            {
              "k": "míngtiān",
              "py": "míngtiān",
              "say": "明天",
              "ex": "明天",
              "char": "明",
              "alt": [
                "mǐngtiān",
                "míngtián",
                "mìngtiǎn"
              ],
              "h": "ngày mai · 2+1"
            },
            {
              "k": "xuéxí",
              "py": "xuéxí",
              "say": "学习",
              "ex": "学习",
              "char": "学",
              "alt": [
                "xuěxí",
                "xuéxǐ",
                "xuèxì"
              ],
              "h": "học tập · 2+2"
            },
            {
              "k": "píngguǒ",
              "py": "píngguǒ",
              "say": "苹果",
              "ex": "苹果",
              "char": "苹",
              "alt": [
                "pǐngguǒ",
                "píngguò",
                "pìngguō"
              ],
              "h": "táo · 2+3"
            },
            {
              "k": "xuéxiào",
              "py": "xuéxiào",
              "say": "学校",
              "ex": "学校",
              "char": "学",
              "alt": [
                "xuěxiào",
                "xuéxiāo",
                "xuèxiáo"
              ],
              "h": "trường học · 2+4"
            },
            {
              "k": "péngyou",
              "py": "péngyou",
              "say": "朋友",
              "ex": "朋友",
              "char": "朋",
              "alt": [
                "pěngyou",
                "péngyōu",
                "pèngyou"
              ],
              "h": "bạn bè · 2+nhẹ"
            }
          ]
        },
        {
          "name": "Thanh 3 + …",
          "items": [
            {
              "k": "lǎoshī",
              "py": "lǎoshī",
              "say": "老师",
              "ex": "老师",
              "char": "老",
              "alt": [
                "làoshī",
                "lǎoshí",
                "lāoshǐ"
              ],
              "h": "thầy cô · 3+1"
            },
            {
              "k": "lǚyóu",
              "py": "lǚyóu",
              "say": "旅游",
              "ex": "旅游",
              "char": "旅",
              "alt": [
                "lǜyóu",
                "lǚyǒu",
                "lǖyòu"
              ],
              "h": "du lịch · 3+2"
            },
            {
              "k": "nǐhǎo",
              "py": "nǐhǎo",
              "say": "你好",
              "ex": "你好",
              "char": "你",
              "alt": [
                "nìhǎo",
                "nǐhào",
                "nīhāo"
              ],
              "h": "xin chào · 3+3, đọc ní hǎo"
            },
            {
              "k": "kǎoshì",
              "py": "kǎoshì",
              "say": "考试",
              "ex": "考试",
              "char": "考",
              "alt": [
                "kàoshì",
                "kǎoshī",
                "kāoshí"
              ],
              "h": "thi · 3+4"
            },
            {
              "k": "jiějie",
              "py": "jiějie",
              "say": "姐姐",
              "ex": "姐姐",
              "char": "姐",
              "alt": [
                "jièjie",
                "jiějiē",
                "jiējie"
              ],
              "h": "chị gái · 3+nhẹ"
            }
          ]
        },
        {
          "name": "Thanh 4 + …",
          "items": [
            {
              "k": "qìchē",
              "py": "qìchē",
              "say": "汽车",
              "ex": "汽车",
              "char": "汽",
              "alt": [
                "qīchē",
                "qìché",
                "qíchě"
              ],
              "h": "ô tô · 4+1"
            },
            {
              "k": "wèntí",
              "py": "wèntí",
              "say": "问题",
              "ex": "问题",
              "char": "问",
              "alt": [
                "wēntí",
                "wèntǐ",
                "wéntì"
              ],
              "h": "vấn đề · 4+2"
            },
            {
              "k": "Hànyǔ",
              "py": "Hànyǔ",
              "say": "汉语",
              "ex": "汉语",
              "char": "汉",
              "alt": [
                "Hānyǔ",
                "Hànyù",
                "Hányū"
              ],
              "h": "tiếng Hán · 4+3"
            },
            {
              "k": "zàijiàn",
              "py": "zàijiàn",
              "say": "再见",
              "ex": "再见",
              "char": "再",
              "alt": [
                "zāijiàn",
                "zàijiān",
                "záijián"
              ],
              "h": "tạm biệt · 4+4"
            },
            {
              "k": "xièxie",
              "py": "xièxie",
              "say": "谢谢",
              "ex": "谢谢",
              "char": "谢",
              "alt": [
                "xiēxie",
                "xièxiē",
                "xiéxie"
              ],
              "h": "cảm ơn · 4+nhẹ"
            }
          ]
        }
      ]
    },
    {
      "id": "pa-08",
      "kind": "pinyin",
      "title": "Âm cuốn lưỡi 儿化",
      "titleZh": "儿化音",
      "goal": "Nhiều từ, nhất là ở miền Bắc Trung Quốc, có thêm “r” ở cuối: 哪儿 nǎr, 一点儿 yìdiǎnr. Chữ 儿 lúc này không đọc thành một âm riêng.",
      "notes": [
        {
          "t": "Đọc thế nào?",
          "d": "Đọc âm tiết trước như bình thường, đến cuối thì cong đầu lưỡi lên (như chuẩn bị đọc r) ngay trong cùng một hơi. 哪儿 là một âm tiết nǎr, không phải hai âm “nǎ ér”.",
          "ex": [
            {
              "zh": "你去哪儿？",
              "py": "Nǐ qù nǎr?",
              "vi": "Bạn đi đâu?"
            },
            {
              "zh": "请说慢一点儿。",
              "py": "Qǐng shuō màn yìdiǎnr.",
              "vi": "Xin nói chậm một chút."
            }
          ]
        },
        {
          "t": "Âm cuối bị nuốt",
          "d": "Vần kết thúc bằng -n hoặc -i thì bỏ âm đó rồi mới cong lưỡi: 一点儿 yìdiǎnr đọc gần “yì diǎr”, 玩儿 wánr gần “wár”, 小孩儿 gần “xiǎo hár”."
        },
        {
          "t": "Có bắt buộc không?",
          "d": "Người Bắc Kinh dùng rất nhiều. Người miền Nam Trung Quốc và Đài Loan thường bỏ 儿: nói 哪里 nǎlǐ thay 哪儿, 一点 thay 一点儿. Nói kiểu nào cũng được hiểu. Chữ 儿 đứng đầu từ thì vẫn đọc đủ: 儿子 érzi (con trai).",
          "ex": [
            {
              "zh": "哪里",
              "py": "nǎlǐ",
              "vi": "ở đâu (miền Nam)"
            },
            {
              "zh": "儿子",
              "py": "érzi",
              "vi": "con trai"
            }
          ]
        }
      ],
      "groups": [
        {
          "name": "Nghe và chọn đúng cách đọc",
          "items": [
            {
              "k": "nǎr",
              "py": "nǎr",
              "say": "哪儿",
              "ex": "哪儿",
              "char": "哪",
              "alt": [
                "nǎ’ér",
                "nǎ",
                "nàr"
              ],
              "h": "ở đâu"
            },
            {
              "k": "zhèr",
              "py": "zhèr",
              "say": "这儿",
              "ex": "这儿",
              "char": "这",
              "alt": [
                "zhè’ér",
                "zhè",
                "zhēr"
              ],
              "h": "ở đây"
            },
            {
              "k": "nàr",
              "py": "nàr",
              "say": "那儿",
              "ex": "那儿",
              "char": "那",
              "alt": [
                "nǎr",
                "nà",
                "nà’ér"
              ],
              "h": "ở đó"
            },
            {
              "k": "yìdiǎnr",
              "py": "yìdiǎnr",
              "say": "一点儿",
              "ex": "一点儿",
              "char": "一",
              "alt": [
                "yìdiǎn",
                "yìdiǎn’ér",
                "yídiǎnr"
              ],
              "h": "một chút"
            },
            {
              "k": "yíhuìr",
              "py": "yíhuìr",
              "say": "一会儿",
              "ex": "一会儿",
              "char": "一",
              "alt": [
                "yíhuì",
                "yìhuìr",
                "yíhuì’ér"
              ],
              "h": "một lát"
            },
            {
              "k": "wánr",
              "py": "wánr",
              "say": "玩儿",
              "ex": "玩儿",
              "char": "玩",
              "alt": [
                "wán",
                "wǎnr",
                "wán’ér"
              ],
              "h": "chơi"
            },
            {
              "k": "huār",
              "py": "huār",
              "say": "花儿",
              "ex": "花儿",
              "char": "花",
              "alt": [
                "huā",
                "huā’ér",
                "huàr"
              ],
              "h": "hoa"
            },
            {
              "k": "xiǎoháir",
              "py": "xiǎoháir",
              "say": "小孩儿",
              "ex": "小孩儿",
              "char": "小",
              "alt": [
                "xiǎohái",
                "xiǎohái’ér",
                "xiàoháir"
              ],
              "h": "trẻ con"
            },
            {
              "k": "méishìr",
              "py": "méishìr",
              "say": "没事儿",
              "ex": "没事儿",
              "char": "没",
              "alt": [
                "méishì",
                "méishì’ér",
                "mèishìr"
              ],
              "h": "không sao"
            },
            {
              "k": "hǎowánr",
              "py": "hǎowánr",
              "say": "好玩儿",
              "ex": "好玩儿",
              "char": "好",
              "alt": [
                "hǎowán",
                "hàowánr",
                "hǎowán’ér"
              ],
              "h": "vui, hay"
            }
          ]
        }
      ]
    },
  ]
});
})();
