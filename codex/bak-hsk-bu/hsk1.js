/* HSK 1 – Nhập môn giao tiếp (Claude soạn) */
(window.ZH = window.ZH || { levels: [] }).levels.push({
  id: 'hsk1', order: 2.5, color: '#C8261C',
  title: 'HSK 1 – Giao tiếp cơ bản',
  desc: '10 bài, khoảng 120 từ. Chào hỏi, giới thiệu, số đếm, mua bán, hỏi đường.',
  lessons: [
  {
    id: 'hsk1-01', title: 'Chào hỏi', titleZh: '你好', video: 'assets/video/hsk1-01.mp4',
    goal: 'Chào, cảm ơn, xin lỗi và tạm biệt bằng tiếng Trung.',
    vocab: [
      { hz: '你', py: 'nǐ', vi: 'bạn, anh, chị', hv: 'nhĩ', ex: { zh: '你好！', py: 'Nǐ hǎo!', vi: 'Chào bạn!' } },
      { hz: '好', py: 'hǎo', vi: 'tốt, khỏe', hv: 'hảo', ex: { zh: '我很好。', py: 'Wǒ hěn hǎo.', vi: 'Tôi rất khỏe.' } },
      { hz: '您', py: 'nín', vi: 'ngài, ông, bà (lịch sự)', hv: 'nâm', ex: { zh: '您好！', py: 'Nín hǎo!', vi: 'Chào ông/bà!' } },
      { hz: '我', py: 'wǒ', vi: 'tôi', hv: 'ngã', ex: { zh: '我是学生。', py: 'Wǒ shì xuésheng.', vi: 'Tôi là học sinh.' } },
      { hz: '你们', py: 'nǐmen', vi: 'các bạn', hv: 'nhĩ môn', ex: { zh: '你们好！', py: 'Nǐmen hǎo!', vi: 'Chào các bạn!' } },
      { hz: '谢谢', py: 'xièxie', vi: 'cảm ơn', hv: 'tạ tạ', ex: { zh: '谢谢你！', py: 'Xièxie nǐ!', vi: 'Cảm ơn bạn!' } },
      { hz: '不客气', py: 'bú kèqi', vi: 'không có gì', hv: 'bất khách khí', ex: { zh: '不客气！', py: 'Bú kèqi!', vi: 'Không có gì!' } },
      { hz: '对不起', py: 'duìbuqǐ', vi: 'xin lỗi', hv: 'đối bất khởi', ex: { zh: '对不起，我来晚了。', py: 'Duìbuqǐ, wǒ lái wǎn le.', vi: 'Xin lỗi, tôi đến muộn.' } },
      { hz: '没关系', py: 'méi guānxi', vi: 'không sao', hv: 'một quan hệ', ex: { zh: '没关系！', py: 'Méi guānxi!', vi: 'Không sao đâu!' } },
      { hz: '再见', py: 'zàijiàn', vi: 'tạm biệt', hv: 'tái kiến', ex: { zh: '老师，再见！', py: 'Lǎoshī, zàijiàn!', vi: 'Em chào thầy ạ!' } },
    ],
    grammar: [
      { point: 'Người + 好', explain: 'Gắn 好 sau người muốn chào. Chào người lớn tuổi, khách hàng thì dùng 您好.', examples: [
        { zh: '老师好！', py: 'Lǎoshī hǎo!', vi: 'Em chào thầy/cô!' }, { zh: '大家好！', py: 'Dàjiā hǎo!', vi: 'Chào mọi người!' }] },
      { point: '们 – số nhiều', explain: 'Thêm 们 sau đại từ chỉ người để thành số nhiều: 我们 chúng tôi, 你们 các bạn, 他们 họ.', examples: [
        { zh: '我们是朋友。', py: 'Wǒmen shì péngyou.', vi: 'Chúng tôi là bạn bè.' }, { zh: '他们好吗？', py: 'Tāmen hǎo ma?', vi: 'Họ khỏe không?' }] },
    ],
    dialogue: [
      { who: 'Lan', zh: '你好！', py: 'Nǐ hǎo!', vi: 'Chào bạn!' },
      { who: 'Minh', zh: '你好！你好吗？', py: 'Nǐ hǎo! Nǐ hǎo ma?', vi: 'Chào bạn! Bạn khỏe không?' },
      { who: 'Lan', zh: '我很好，谢谢！你呢？', py: 'Wǒ hěn hǎo, xièxie! Nǐ ne?', vi: 'Mình khỏe, cảm ơn! Còn bạn?' },
      { who: 'Minh', zh: '我也很好。', py: 'Wǒ yě hěn hǎo.', vi: 'Mình cũng khỏe.' },
      { who: 'Lan', zh: '再见！', py: 'Zàijiàn!', vi: 'Tạm biệt!' },
      { who: 'Minh', zh: '再见！', py: 'Zàijiàn!', vi: 'Tạm biệt!' },
    ],
    write: ['你', '好', '我', '谢', '再', '见'],
  },
  {
    id: 'hsk1-02', title: 'Giới thiệu bản thân', titleZh: '你叫什么名字', video: 'assets/video/hsk1-02.mp4',
    goal: 'Hỏi tên, nói tên, quốc tịch và nghề nghiệp.',
    vocab: [
      { hz: '叫', py: 'jiào', vi: 'gọi, tên là', hv: 'khiếu', ex: { zh: '我叫阮明。', py: 'Wǒ jiào Ruǎn Míng.', vi: 'Tôi tên là Nguyễn Minh.' } },
      { hz: '什么', py: 'shénme', vi: 'cái gì', hv: 'thập ma', ex: { zh: '这是什么？', py: 'Zhè shì shénme?', vi: 'Đây là cái gì?' } },
      { hz: '名字', py: 'míngzi', vi: 'tên', hv: 'danh tự', ex: { zh: '你的名字很好听。', py: 'Nǐ de míngzi hěn hǎotīng.', vi: 'Tên bạn hay quá.' } },
      { hz: '是', py: 'shì', vi: 'là', hv: 'thị', ex: { zh: '他是老师。', py: 'Tā shì lǎoshī.', vi: 'Anh ấy là giáo viên.' } },
      { hz: '人', py: 'rén', vi: 'người', hv: 'nhân', ex: { zh: '我是越南人。', py: 'Wǒ shì Yuènán rén.', vi: 'Tôi là người Việt Nam.' } },
      { hz: '中国', py: 'Zhōngguó', vi: 'Trung Quốc', hv: 'Trung Quốc', ex: { zh: '她是中国人。', py: 'Tā shì Zhōngguó rén.', vi: 'Cô ấy là người Trung Quốc.' } },
      { hz: '越南', py: 'Yuènán', vi: 'Việt Nam', hv: 'Việt Nam', ex: { zh: '越南很美。', py: 'Yuènán hěn měi.', vi: 'Việt Nam rất đẹp.' } },
      { hz: '老师', py: 'lǎoshī', vi: 'giáo viên, thầy cô', hv: 'lão sư', ex: { zh: '王老师好！', py: 'Wáng lǎoshī hǎo!', vi: 'Chào thầy Vương!' } },
      { hz: '学生', py: 'xuésheng', vi: 'học sinh, sinh viên', hv: 'học sinh', ex: { zh: '你是学生吗？', py: 'Nǐ shì xuésheng ma?', vi: 'Bạn là sinh viên à?' } },
      { hz: '认识', py: 'rènshi', vi: 'quen biết', hv: 'nhận thức', ex: { zh: '你认识他吗？', py: 'Nǐ rènshi tā ma?', vi: 'Bạn có quen anh ấy không?' } },
      { hz: '高兴', py: 'gāoxìng', vi: 'vui', hv: 'cao hứng', ex: { zh: '认识你很高兴。', py: 'Rènshi nǐ hěn gāoxìng.', vi: 'Rất vui được làm quen với bạn.' } },
      { hz: '他 / 她', py: 'tā', vi: 'anh ấy / cô ấy', hv: 'tha', ex: { zh: '她是我朋友。', py: 'Tā shì wǒ péngyou.', vi: 'Cô ấy là bạn tôi.' } },
    ],
    grammar: [
      { point: 'A 是 B', explain: 'Câu “A là B”. Phủ định thêm 不 trước 是: A 不是 B (đọc bú shì).', examples: [
        { zh: '我是越南人。', py: 'Wǒ shì Yuènán rén.', vi: 'Tôi là người Việt Nam.' }, { zh: '他不是老师。', py: 'Tā bú shì lǎoshī.', vi: 'Anh ấy không phải giáo viên.' }] },
      { point: 'Câu hỏi với 吗', explain: 'Thêm 吗 vào cuối câu kể là thành câu hỏi có/không. Giữ nguyên trật tự câu.', examples: [
        { zh: '你是中国人吗？', py: 'Nǐ shì Zhōngguó rén ma?', vi: 'Bạn là người Trung Quốc à?' }, { zh: '你认识她吗？', py: 'Nǐ rènshi tā ma?', vi: 'Bạn quen cô ấy không?' }] },
      { point: 'Câu hỏi với 什么', explain: 'Đặt 什么 đúng vào chỗ của thông tin muốn hỏi, không đảo lên đầu câu như tiếng Anh.', examples: [
        { zh: '你叫什么名字？', py: 'Nǐ jiào shénme míngzi?', vi: 'Bạn tên là gì?' }, { zh: '你吃什么？', py: 'Nǐ chī shénme?', vi: 'Bạn ăn gì?' }] },
    ],
    dialogue: [
      { who: 'Vương', zh: '你好！你叫什么名字？', py: 'Nǐ hǎo! Nǐ jiào shénme míngzi?', vi: 'Chào bạn! Bạn tên gì?' },
      { who: 'Hoa', zh: '我叫阮花。你呢？', py: 'Wǒ jiào Ruǎn Huā. Nǐ ne?', vi: 'Mình tên Nguyễn Hoa. Còn bạn?' },
      { who: 'Vương', zh: '我叫王明。你是中国人吗？', py: 'Wǒ jiào Wáng Míng. Nǐ shì Zhōngguó rén ma?', vi: 'Mình là Vương Minh. Bạn là người Trung Quốc à?' },
      { who: 'Hoa', zh: '不是，我是越南人。', py: 'Bú shì, wǒ shì Yuènán rén.', vi: 'Không, mình là người Việt Nam.' },
      { who: 'Vương', zh: '你是学生吗？', py: 'Nǐ shì xuésheng ma?', vi: 'Bạn là sinh viên à?' },
      { who: 'Hoa', zh: '是，我是学生。认识你很高兴！', py: 'Shì, wǒ shì xuésheng. Rènshi nǐ hěn gāoxìng!', vi: 'Ừ, mình là sinh viên. Rất vui được làm quen!' },
    ],
    write: ['叫', '名', '字', '是', '人', '中'],
  },
  {
    id: 'hsk1-03', title: 'Số đếm và tuổi', titleZh: '你今年几岁', video: null,
    goal: 'Đếm từ 1 đến 99, hỏi tuổi và hỏi số lượng.',
    vocab: [
      { hz: '一', py: 'yī', vi: 'một', hv: 'nhất', ex: { zh: '一个人', py: 'yí ge rén', vi: 'một người' } },
      { hz: '二', py: 'èr', vi: 'hai', hv: 'nhị', ex: { zh: '十二', py: 'shí\'èr', vi: 'mười hai' } },
      { hz: '三', py: 'sān', vi: 'ba', hv: 'tam', ex: { zh: '三十', py: 'sānshí', vi: 'ba mươi' } },
      { hz: '四', py: 'sì', vi: 'bốn', hv: 'tứ', ex: { zh: '四个学生', py: 'sì ge xuésheng', vi: 'bốn học sinh' } },
      { hz: '五', py: 'wǔ', vi: 'năm', hv: 'ngũ', ex: { zh: '五十五', py: 'wǔshíwǔ', vi: 'năm mươi lăm' } },
      { hz: '六', py: 'liù', vi: 'sáu', hv: 'lục', ex: { zh: '六岁', py: 'liù suì', vi: 'sáu tuổi' } },
      { hz: '七', py: 'qī', vi: 'bảy', hv: 'thất', ex: { zh: '七个', py: 'qī ge', vi: 'bảy cái' } },
      { hz: '八', py: 'bā', vi: 'tám', hv: 'bát', ex: { zh: '八十', py: 'bāshí', vi: 'tám mươi' } },
      { hz: '九', py: 'jiǔ', vi: 'chín', hv: 'cửu', ex: { zh: '九十九', py: 'jiǔshíjiǔ', vi: 'chín mươi chín' } },
      { hz: '十', py: 'shí', vi: 'mười', hv: 'thập', ex: { zh: '十个人', py: 'shí ge rén', vi: 'mười người' } },
      { hz: '几', py: 'jǐ', vi: 'mấy (dưới 10)', hv: 'kỷ', ex: { zh: '你有几个孩子？', py: 'Nǐ yǒu jǐ ge háizi?', vi: 'Bạn có mấy con?' } },
      { hz: '岁', py: 'suì', vi: 'tuổi', hv: 'tuế', ex: { zh: '我二十五岁。', py: 'Wǒ èrshíwǔ suì.', vi: 'Tôi 25 tuổi.' } },
      { hz: '多少', py: 'duōshao', vi: 'bao nhiêu', hv: 'đa thiểu', ex: { zh: '你们班有多少学生？', py: 'Nǐmen bān yǒu duōshao xuésheng?', vi: 'Lớp các bạn có bao nhiêu học sinh?' } },
    ],
    grammar: [
      { point: 'Ghép số', explain: 'Ghép như tiếng Việt: 十一 = mười một, 二十 = hai mươi, 二十一 = hai mốt, 九十九 = chín chín.', examples: [
        { zh: '我三十岁。', py: 'Wǒ sānshí suì.', vi: 'Tôi 30 tuổi.' }, { zh: '我妈妈五十八岁。', py: 'Wǒ māma wǔshíbā suì.', vi: 'Mẹ tôi 58 tuổi.' }] },
      { point: '几 và 多少', explain: '几 hỏi số nhỏ (thường dưới 10), phải có lượng từ đi kèm. 多少 hỏi số bất kỳ, có thể bỏ lượng từ.', examples: [
        { zh: '你几岁？', py: 'Nǐ jǐ suì?', vi: 'Con mấy tuổi? (hỏi trẻ em)' }, { zh: '你今年多大？', py: 'Nǐ jīnnián duō dà?', vi: 'Năm nay bạn bao nhiêu tuổi? (người lớn)' }] },
    ],
    dialogue: [
      { who: 'Cô giáo', zh: '小朋友，你几岁？', py: 'Xiǎopéngyou, nǐ jǐ suì?', vi: 'Bé ơi, con mấy tuổi?' },
      { who: 'Bé An', zh: '我六岁。', py: 'Wǒ liù suì.', vi: 'Con sáu tuổi.' },
      { who: 'Cô giáo', zh: '你妈妈今年多大？', py: 'Nǐ māma jīnnián duō dà?', vi: 'Mẹ con năm nay bao nhiêu tuổi?' },
      { who: 'Bé An', zh: '我妈妈三十二岁。', py: 'Wǒ māma sānshí\'èr suì.', vi: 'Mẹ con 32 tuổi.' },
      { who: 'Cô giáo', zh: '你们班有多少学生？', py: 'Nǐmen bān yǒu duōshao xuésheng?', vi: 'Lớp con có bao nhiêu bạn?' },
      { who: 'Bé An', zh: '有二十个。', py: 'Yǒu èrshí ge.', vi: 'Có hai mươi bạn ạ.' },
    ],
    write: ['一', '二', '三', '十', '几', '岁'],
  },
  {
    id: 'hsk1-04', title: 'Gia đình', titleZh: '我的家', video: null,
    goal: 'Nói nhà có mấy người, có ai, dùng 有 / 没有 và 的.',
    vocab: [
      { hz: '家', py: 'jiā', vi: 'nhà, gia đình', hv: 'gia', ex: { zh: '我家在河内。', py: 'Wǒ jiā zài Hénèi.', vi: 'Nhà tôi ở Hà Nội.' } },
      { hz: '爸爸', py: 'bàba', vi: 'bố', hv: 'bá bá', ex: { zh: '我爸爸是医生。', py: 'Wǒ bàba shì yīshēng.', vi: 'Bố tôi là bác sĩ.' } },
      { hz: '妈妈', py: 'māma', vi: 'mẹ', hv: 'ma ma', ex: { zh: '妈妈在家。', py: 'Māma zài jiā.', vi: 'Mẹ ở nhà.' } },
      { hz: '儿子', py: 'érzi', vi: 'con trai', hv: 'nhi tử', ex: { zh: '他有一个儿子。', py: 'Tā yǒu yí ge érzi.', vi: 'Anh ấy có một con trai.' } },
      { hz: '女儿', py: 'nǚ\'ér', vi: 'con gái', hv: 'nữ nhi', ex: { zh: '我女儿八岁。', py: 'Wǒ nǚ\'ér bā suì.', vi: 'Con gái tôi 8 tuổi.' } },
      { hz: '有', py: 'yǒu', vi: 'có', hv: 'hữu', ex: { zh: '我有两个女儿。', py: 'Wǒ yǒu liǎng ge nǚ\'ér.', vi: 'Tôi có hai con gái.' } },
      { hz: '没有', py: 'méiyǒu', vi: 'không có', hv: 'một hữu', ex: { zh: '我没有哥哥。', py: 'Wǒ méiyǒu gēge.', vi: 'Tôi không có anh trai.' } },
      { hz: '口', py: 'kǒu', vi: 'nhân khẩu (lượng từ người trong nhà)', hv: 'khẩu', ex: { zh: '你家有几口人？', py: 'Nǐ jiā yǒu jǐ kǒu rén?', vi: 'Nhà bạn có mấy người?' } },
      { hz: '的', py: 'de', vi: 'của', hv: 'đích', ex: { zh: '这是我的书。', py: 'Zhè shì wǒ de shū.', vi: 'Đây là sách của tôi.' } },
      { hz: '个', py: 'gè', vi: 'cái, con (lượng từ chung)', hv: 'cá', ex: { zh: '三个人', py: 'sān ge rén', vi: 'ba người' } },
      { hz: '和', py: 'hé', vi: 'và', hv: 'hòa', ex: { zh: '爸爸和妈妈', py: 'bàba hé māma', vi: 'bố và mẹ' } },
      { hz: '朋友', py: 'péngyou', vi: 'bạn bè', hv: 'bằng hữu', ex: { zh: '他是我的好朋友。', py: 'Tā shì wǒ de hǎo péngyou.', vi: 'Cậu ấy là bạn thân của tôi.' } },
    ],
    grammar: [
      { point: '有 / 没有', explain: 'Phủ định của 有 luôn là 没有, không bao giờ nói 不有.', examples: [
        { zh: '我有一个儿子。', py: 'Wǒ yǒu yí ge érzi.', vi: 'Tôi có một con trai.' }, { zh: '他没有女儿。', py: 'Tā méiyǒu nǚ\'ér.', vi: 'Anh ấy không có con gái.' }] },
      { point: 'Số + lượng từ + danh từ', explain: 'Giữa số và danh từ phải có lượng từ, giống “một CON mèo”. Số 2 đi với lượng từ thì dùng 两 (liǎng), không dùng 二.', examples: [
        { zh: '两个人', py: 'liǎng ge rén', vi: 'hai người' }, { zh: '我家有四口人。', py: 'Wǒ jiā yǒu sì kǒu rén.', vi: 'Nhà tôi có 4 người.' }] },
      { point: 'A 的 B', explain: 'B của A. Với người thân thiết có thể bỏ 的: 我妈妈, 我家.', examples: [
        { zh: '老师的名字', py: 'lǎoshī de míngzi', vi: 'tên của thầy giáo' }, { zh: '我朋友', py: 'wǒ péngyou', vi: 'bạn tôi' }] },
    ],
    dialogue: [
      { who: 'Tuấn', zh: '你家有几口人？', py: 'Nǐ jiā yǒu jǐ kǒu rén?', vi: 'Nhà bạn có mấy người?' },
      { who: 'Lý Na', zh: '我家有四口人：爸爸、妈妈、哥哥和我。', py: 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, gēge hé wǒ.', vi: 'Nhà mình 4 người: bố, mẹ, anh trai và mình.' },
      { who: 'Lý Na', zh: '你呢？', py: 'Nǐ ne?', vi: 'Còn bạn?' },
      { who: 'Tuấn', zh: '我家有三口人。我没有哥哥。', py: 'Wǒ jiā yǒu sān kǒu rén. Wǒ méiyǒu gēge.', vi: 'Nhà mình 3 người. Mình không có anh trai.' },
      { who: 'Lý Na', zh: '你爸爸做什么工作？', py: 'Nǐ bàba zuò shénme gōngzuò?', vi: 'Bố bạn làm nghề gì?' },
      { who: 'Tuấn', zh: '他是老师。', py: 'Tā shì lǎoshī.', vi: 'Bố mình là giáo viên.' },
    ],
    write: ['家', '爸', '妈', '有', '的', '口'],
  },
  {
    id: 'hsk1-05', title: 'Ngày giờ', titleZh: '现在几点', video: null,
    goal: 'Nói thứ, ngày, tháng, năm và giờ giấc.',
    vocab: [
      { hz: '今天', py: 'jīntiān', vi: 'hôm nay', hv: 'kim thiên', ex: { zh: '今天星期一。', py: 'Jīntiān xīngqīyī.', vi: 'Hôm nay thứ hai.' } },
      { hz: '明天', py: 'míngtiān', vi: 'ngày mai', hv: 'minh thiên', ex: { zh: '明天见！', py: 'Míngtiān jiàn!', vi: 'Mai gặp nhé!' } },
      { hz: '昨天', py: 'zuótiān', vi: 'hôm qua', hv: 'tạc thiên', ex: { zh: '昨天很冷。', py: 'Zuótiān hěn lěng.', vi: 'Hôm qua rất lạnh.' } },
      { hz: '年', py: 'nián', vi: 'năm', hv: 'niên', ex: { zh: '二〇二六年', py: 'èr líng èr liù nián', vi: 'năm 2026' } },
      { hz: '月', py: 'yuè', vi: 'tháng', hv: 'nguyệt', ex: { zh: '十二月', py: 'shí\'èr yuè', vi: 'tháng mười hai' } },
      { hz: '号', py: 'hào', vi: 'ngày (mùng)', hv: 'hiệu', ex: { zh: '今天几号？', py: 'Jīntiān jǐ hào?', vi: 'Hôm nay ngày mấy?' } },
      { hz: '星期', py: 'xīngqī', vi: 'tuần, thứ', hv: 'tinh kỳ', ex: { zh: '星期天我不工作。', py: 'Xīngqītiān wǒ bù gōngzuò.', vi: 'Chủ nhật tôi không làm việc.' } },
      { hz: '现在', py: 'xiànzài', vi: 'bây giờ', hv: 'hiện tại', ex: { zh: '现在几点？', py: 'Xiànzài jǐ diǎn?', vi: 'Bây giờ mấy giờ?' } },
      { hz: '点', py: 'diǎn', vi: 'giờ', hv: 'điểm', ex: { zh: '八点上班。', py: 'Bā diǎn shàngbān.', vi: '8 giờ đi làm.' } },
      { hz: '分钟', py: 'fēnzhōng', vi: 'phút', hv: 'phân chung', ex: { zh: '等十分钟。', py: 'Děng shí fēnzhōng.', vi: 'Đợi 10 phút.' } },
      { hz: '上午', py: 'shàngwǔ', vi: 'buổi sáng', hv: 'thượng ngọ', ex: { zh: '上午九点', py: 'shàngwǔ jiǔ diǎn', vi: '9 giờ sáng' } },
      { hz: '下午', py: 'xiàwǔ', vi: 'buổi chiều', hv: 'hạ ngọ', ex: { zh: '下午我去商店。', py: 'Xiàwǔ wǒ qù shāngdiàn.', vi: 'Chiều tôi đi cửa hàng.' } },
    ],
    grammar: [
      { point: 'Thứ tự lớn → nhỏ', explain: 'Ngày tháng nói ngược tiếng Việt: năm → tháng → ngày → thứ → buổi → giờ.', examples: [
        { zh: '二〇二六年十二月十七号', py: 'èr líng èr liù nián shí\'èr yuè shíqī hào', vi: 'ngày 17 tháng 12 năm 2026' }, { zh: '明天上午十点', py: 'míngtiān shàngwǔ shí diǎn', vi: '10 giờ sáng mai' }] },
      { point: '星期 + số', explain: 'Thứ hai là 星期一, thứ ba 星期二 … thứ bảy 星期六. Chủ nhật là 星期天 (hoặc 星期日).', examples: [
        { zh: '今天星期几？', py: 'Jīntiān xīngqī jǐ?', vi: 'Hôm nay thứ mấy?' }, { zh: '今天星期五。', py: 'Jīntiān xīngqīwǔ.', vi: 'Hôm nay thứ sáu.' }] },
      { point: 'Thời gian đứng trước động từ', explain: 'Từ chỉ thời gian đặt trước động từ (đầu câu hoặc sau chủ ngữ), không để cuối câu như tiếng Việt.', examples: [
        { zh: '我明天去北京。', py: 'Wǒ míngtiān qù Běijīng.', vi: 'Mai tôi đi Bắc Kinh.' }, { zh: '他下午三点来。', py: 'Tā xiàwǔ sān diǎn lái.', vi: 'Ba giờ chiều anh ấy đến.' }] },
    ],
    dialogue: [
      { who: 'Mai', zh: '今天几号？', py: 'Jīntiān jǐ hào?', vi: 'Hôm nay ngày mấy?' },
      { who: 'Hùng', zh: '今天十七号，星期四。', py: 'Jīntiān shíqī hào, xīngqīsì.', vi: 'Hôm nay 17, thứ năm.' },
      { who: 'Mai', zh: '现在几点？', py: 'Xiànzài jǐ diǎn?', vi: 'Bây giờ mấy giờ?' },
      { who: 'Hùng', zh: '现在下午两点十分。', py: 'Xiànzài xiàwǔ liǎng diǎn shí fēn.', vi: 'Bây giờ 2 giờ 10 chiều.' },
      { who: 'Mai', zh: '明天上午你工作吗？', py: 'Míngtiān shàngwǔ nǐ gōngzuò ma?', vi: 'Sáng mai bạn có làm việc không?' },
      { who: 'Hùng', zh: '不工作。明天见！', py: 'Bù gōngzuò. Míngtiān jiàn!', vi: 'Không. Mai gặp nhé!' },
    ],
    write: ['今', '天', '年', '月', '点', '午'],
  },
  {
    id: 'hsk1-06', title: 'Ăn uống', titleZh: '你想吃什么', video: 'assets/video/hsk1-06.mp4',
    goal: 'Gọi món, nói mình muốn ăn uống gì.',
    vocab: [
      { hz: '吃', py: 'chī', vi: 'ăn', hv: 'cật', ex: { zh: '你吃饭了吗？', py: 'Nǐ chī fàn le ma?', vi: 'Bạn ăn cơm chưa?' } },
      { hz: '喝', py: 'hē', vi: 'uống', hv: 'hát', ex: { zh: '我想喝水。', py: 'Wǒ xiǎng hē shuǐ.', vi: 'Tôi muốn uống nước.' } },
      { hz: '想', py: 'xiǎng', vi: 'muốn; nhớ', hv: 'tưởng', ex: { zh: '我想吃米饭。', py: 'Wǒ xiǎng chī mǐfàn.', vi: 'Tôi muốn ăn cơm.' } },
      { hz: '水', py: 'shuǐ', vi: 'nước', hv: 'thủy', ex: { zh: '一杯水', py: 'yì bēi shuǐ', vi: 'một cốc nước' } },
      { hz: '茶', py: 'chá', vi: 'trà', hv: 'trà', ex: { zh: '中国茶很好喝。', py: 'Zhōngguó chá hěn hǎohē.', vi: 'Trà Trung Quốc rất ngon.' } },
      { hz: '米饭', py: 'mǐfàn', vi: 'cơm', hv: 'mễ phạn', ex: { zh: '两碗米饭', py: 'liǎng wǎn mǐfàn', vi: 'hai bát cơm' } },
      { hz: '菜', py: 'cài', vi: 'món ăn; rau', hv: 'thái', ex: { zh: '这个菜很好吃。', py: 'Zhège cài hěn hǎochī.', vi: 'Món này rất ngon.' } },
      { hz: '苹果', py: 'píngguǒ', vi: 'táo', hv: 'bình quả', ex: { zh: '我喜欢吃苹果。', py: 'Wǒ xǐhuan chī píngguǒ.', vi: 'Tôi thích ăn táo.' } },
      { hz: '杯子', py: 'bēizi', vi: 'cái cốc', hv: 'bôi tử', ex: { zh: '这是我的杯子。', py: 'Zhè shì wǒ de bēizi.', vi: 'Đây là cốc của tôi.' } },
      { hz: '饭店', py: 'fàndiàn', vi: 'nhà hàng', hv: 'phạn điếm', ex: { zh: '我们去饭店吃饭。', py: 'Wǒmen qù fàndiàn chī fàn.', vi: 'Chúng ta đi nhà hàng ăn.' } },
      { hz: '喜欢', py: 'xǐhuan', vi: 'thích', hv: 'hỉ hoan', ex: { zh: '你喜欢喝茶吗？', py: 'Nǐ xǐhuan hē chá ma?', vi: 'Bạn thích uống trà không?' } },
      { hz: '请', py: 'qǐng', vi: 'mời; xin', hv: 'thỉnh', ex: { zh: '请喝茶。', py: 'Qǐng hē chá.', vi: 'Mời uống trà.' } },
    ],
    grammar: [
      { point: '想 + động từ', explain: '想 đứng trước động từ nghĩa là “muốn làm gì”. Phủ định: 不想.', examples: [
        { zh: '我想喝茶。', py: 'Wǒ xiǎng hē chá.', vi: 'Tôi muốn uống trà.' }, { zh: '我不想吃米饭。', py: 'Wǒ bù xiǎng chī mǐfàn.', vi: 'Tôi không muốn ăn cơm.' }] },
      { point: '呢 – hỏi lại “còn … thì sao?”', explain: 'Danh từ / đại từ + 呢 để hỏi lại cùng câu hỏi trước đó.', examples: [
        { zh: '我喝茶，你呢？', py: 'Wǒ hē chá, nǐ ne?', vi: 'Tôi uống trà, còn bạn?' }, { zh: '我妈妈呢？', py: 'Wǒ māma ne?', vi: 'Mẹ tôi đâu rồi?' }] },
    ],
    dialogue: [
      { who: 'Phục vụ', zh: '您好！您想吃什么？', py: 'Nín hǎo! Nín xiǎng chī shénme?', vi: 'Xin chào! Anh muốn ăn gì ạ?' },
      { who: 'Khách', zh: '我想吃米饭和这个菜。', py: 'Wǒ xiǎng chī mǐfàn hé zhège cài.', vi: 'Tôi muốn ăn cơm và món này.' },
      { who: 'Phục vụ', zh: '您想喝什么？', py: 'Nín xiǎng hē shénme?', vi: 'Anh muốn uống gì ạ?' },
      { who: 'Khách', zh: '请给我一杯茶。', py: 'Qǐng gěi wǒ yì bēi chá.', vi: 'Cho tôi một cốc trà.' },
      { who: 'Phục vụ', zh: '好的，请等一下。', py: 'Hǎo de, qǐng děng yíxià.', vi: 'Vâng, xin đợi một chút.' },
      { who: 'Khách', zh: '谢谢！', py: 'Xièxie!', vi: 'Cảm ơn!' },
    ],
    write: ['吃', '喝', '水', '茶', '米', '饭'],
  },
  {
    id: 'hsk1-07', title: 'Mua sắm', titleZh: '多少钱', video: 'assets/video/hsk1-07.mp4',
    goal: 'Hỏi giá, mặc cả đơn giản, chỉ đồ vật bằng 这 / 那.',
    vocab: [
      { hz: '买', py: 'mǎi', vi: 'mua', hv: 'mãi', ex: { zh: '我想买衣服。', py: 'Wǒ xiǎng mǎi yīfu.', vi: 'Tôi muốn mua quần áo.' } },
      { hz: '钱', py: 'qián', vi: 'tiền', hv: 'tiền', ex: { zh: '多少钱？', py: 'Duōshao qián?', vi: 'Bao nhiêu tiền?' } },
      { hz: '块', py: 'kuài', vi: 'đồng (tệ, khẩu ngữ)', hv: 'khối', ex: { zh: '十块钱', py: 'shí kuài qián', vi: 'mười tệ' } },
      { hz: '东西', py: 'dōngxi', vi: 'đồ vật', hv: 'đông tây', ex: { zh: '你买什么东西？', py: 'Nǐ mǎi shénme dōngxi?', vi: 'Bạn mua gì?' } },
      { hz: '衣服', py: 'yīfu', vi: 'quần áo', hv: 'y phục', ex: { zh: '这件衣服很漂亮。', py: 'Zhè jiàn yīfu hěn piàoliang.', vi: 'Bộ đồ này rất đẹp.' } },
      { hz: '商店', py: 'shāngdiàn', vi: 'cửa hàng', hv: 'thương điếm', ex: { zh: '商店里人很多。', py: 'Shāngdiàn li rén hěn duō.', vi: 'Trong cửa hàng rất đông người.' } },
      { hz: '这', py: 'zhè', vi: 'này, đây', hv: 'giá', ex: { zh: '这个多少钱？', py: 'Zhège duōshao qián?', vi: 'Cái này bao nhiêu tiền?' } },
      { hz: '那', py: 'nà', vi: 'kia, đó', hv: 'na', ex: { zh: '那是什么？', py: 'Nà shì shénme?', vi: 'Kia là cái gì?' } },
      { hz: '些', py: 'xiē', vi: 'một số, những', hv: 'ta', ex: { zh: '这些苹果', py: 'zhèxiē píngguǒ', vi: 'những quả táo này' } },
      { hz: '太', py: 'tài', vi: 'quá', hv: 'thái', ex: { zh: '太贵了！', py: 'Tài guì le!', vi: 'Đắt quá!' } },
      { hz: '多', py: 'duō', vi: 'nhiều', hv: 'đa', ex: { zh: '人很多。', py: 'Rén hěn duō.', vi: 'Người rất đông.' } },
      { hz: '少', py: 'shǎo', vi: 'ít', hv: 'thiểu', ex: { zh: '钱太少了。', py: 'Qián tài shǎo le.', vi: 'Tiền ít quá.' } },
    ],
    grammar: [
      { point: '太 … 了', explain: 'Diễn tả “quá …”, thường để than hoặc khen. 了 đứng cuối.', examples: [
        { zh: '太贵了！', py: 'Tài guì le!', vi: 'Đắt quá!' }, { zh: '太好了！', py: 'Tài hǎo le!', vi: 'Tuyệt quá!' }] },
      { point: '这 / 那 + lượng từ + danh từ', explain: '这个 cái này, 那个 cái kia, 这些 những cái này. Nói 这个, 那个 khi không rõ lượng từ.', examples: [
        { zh: '这个苹果多少钱？', py: 'Zhège píngguǒ duōshao qián?', vi: 'Quả táo này bao nhiêu tiền?' }, { zh: '我要那些。', py: 'Wǒ yào nàxiē.', vi: 'Tôi lấy mấy cái kia.' }] },
      { point: 'Đọc giá tiền', explain: 'Khẩu ngữ: 块 (đồng) – 毛 (hào). 5,5 tệ = 五块五. Giấy tờ viết 元 yuán.', examples: [
        { zh: '三块五', py: 'sān kuài wǔ', vi: '3,5 tệ' }, { zh: '一百块', py: 'yìbǎi kuài', vi: '100 tệ' }] },
    ],
    dialogue: [
      { who: 'Khách', zh: '老板，这件衣服多少钱？', py: 'Lǎobǎn, zhè jiàn yīfu duōshao qián?', vi: 'Chủ quán ơi, bộ này bao nhiêu tiền?' },
      { who: 'Chủ', zh: '一百二十块。', py: 'Yìbǎi èrshí kuài.', vi: '120 tệ.' },
      { who: 'Khách', zh: '太贵了！八十块，可以吗？', py: 'Tài guì le! Bāshí kuài, kěyǐ ma?', vi: 'Đắt quá! 80 tệ được không?' },
      { who: 'Chủ', zh: '一百块吧。', py: 'Yìbǎi kuài ba.', vi: '100 tệ đi.' },
      { who: 'Khách', zh: '好，我买这件。', py: 'Hǎo, wǒ mǎi zhè jiàn.', vi: 'Được, tôi lấy bộ này.' },
      { who: 'Chủ', zh: '谢谢，欢迎再来！', py: 'Xièxie, huānyíng zài lái!', vi: 'Cảm ơn, lần sau lại ghé nhé!' },
    ],
    write: ['买', '钱', '东', '西', '这', '那'],
  },
  {
    id: 'hsk1-08', title: 'Hỏi đường, nơi chốn', titleZh: '你住在哪儿', video: null,
    goal: 'Hỏi ở đâu, nói vị trí trước / sau / trong.',
    vocab: [
      { hz: '在', py: 'zài', vi: 'ở, tại', hv: 'tại', ex: { zh: '我在学校。', py: 'Wǒ zài xuéxiào.', vi: 'Tôi ở trường.' } },
      { hz: '哪儿', py: 'nǎr', vi: 'ở đâu', hv: 'ná nhi', ex: { zh: '你去哪儿？', py: 'Nǐ qù nǎr?', vi: 'Bạn đi đâu?' } },
      { hz: '这儿', py: 'zhèr', vi: 'ở đây', hv: 'giá nhi', ex: { zh: '我住这儿。', py: 'Wǒ zhù zhèr.', vi: 'Tôi sống ở đây.' } },
      { hz: '那儿', py: 'nàr', vi: 'ở đó', hv: 'na nhi', ex: { zh: '医院在那儿。', py: 'Yīyuàn zài nàr.', vi: 'Bệnh viện ở đằng kia.' } },
      { hz: '住', py: 'zhù', vi: 'ở, sống', hv: 'trú', ex: { zh: '你住在哪儿？', py: 'Nǐ zhù zài nǎr?', vi: 'Bạn sống ở đâu?' } },
      { hz: '学校', py: 'xuéxiào', vi: 'trường học', hv: 'học hiệu', ex: { zh: '学校很大。', py: 'Xuéxiào hěn dà.', vi: 'Trường rất rộng.' } },
      { hz: '医院', py: 'yīyuàn', vi: 'bệnh viện', hv: 'y viện', ex: { zh: '我去医院看病。', py: 'Wǒ qù yīyuàn kàn bìng.', vi: 'Tôi đi bệnh viện khám bệnh.' } },
      { hz: '火车站', py: 'huǒchēzhàn', vi: 'ga tàu hỏa', hv: 'hỏa xa trạm', ex: { zh: '火车站在哪儿？', py: 'Huǒchēzhàn zài nǎr?', vi: 'Ga tàu ở đâu?' } },
      { hz: '前面', py: 'qiánmiàn', vi: 'phía trước', hv: 'tiền diện', ex: { zh: '商店在前面。', py: 'Shāngdiàn zài qiánmiàn.', vi: 'Cửa hàng ở phía trước.' } },
      { hz: '后面', py: 'hòumiàn', vi: 'phía sau', hv: 'hậu diện', ex: { zh: '学校后面有一个饭店。', py: 'Xuéxiào hòumiàn yǒu yí ge fàndiàn.', vi: 'Sau trường có một nhà hàng.' } },
      { hz: '里', py: 'lǐ', vi: 'trong', hv: 'lý', ex: { zh: '杯子里有水。', py: 'Bēizi li yǒu shuǐ.', vi: 'Trong cốc có nước.' } },
      { hz: '工作', py: 'gōngzuò', vi: 'làm việc; công việc', hv: 'công tác', ex: { zh: '我在医院工作。', py: 'Wǒ zài yīyuàn gōngzuò.', vi: 'Tôi làm ở bệnh viện.' } },
    ],
    grammar: [
      { point: 'A 在 + nơi chốn', explain: 'Nói vật / người ở đâu. Hỏi: … 在哪儿？', examples: [
        { zh: '我妈妈在家。', py: 'Wǒ māma zài jiā.', vi: 'Mẹ tôi ở nhà.' }, { zh: '你的杯子在哪儿？', py: 'Nǐ de bēizi zài nǎr?', vi: 'Cốc của bạn đâu?' }] },
      { point: '在 + nơi chốn + động từ', explain: 'Nơi làm việc gì đó đặt TRƯỚC động từ, khác tiếng Việt.', examples: [
        { zh: '他在学校学习。', py: 'Tā zài xuéxiào xuéxí.', vi: 'Anh ấy học ở trường.' }, { zh: '我在饭店吃饭。', py: 'Wǒ zài fàndiàn chī fàn.', vi: 'Tôi ăn cơm ở nhà hàng.' }] },
      { point: 'Nơi chốn + 有 + vật', explain: 'Nói “ở đâu có cái gì”.', examples: [
        { zh: '前面有一个商店。', py: 'Qiánmiàn yǒu yí ge shāngdiàn.', vi: 'Phía trước có một cửa hàng.' }, { zh: '家里没有人。', py: 'Jiā li méiyǒu rén.', vi: 'Trong nhà không có ai.' }] },
    ],
    dialogue: [
      { who: 'Khách', zh: '请问，火车站在哪儿？', py: 'Qǐngwèn, huǒchēzhàn zài nǎr?', vi: 'Cho hỏi, ga tàu ở đâu ạ?' },
      { who: 'Người đi đường', zh: '在前面，医院后面。', py: 'Zài qiánmiàn, yīyuàn hòumiàn.', vi: 'Ở phía trước, sau bệnh viện.' },
      { who: 'Khách', zh: '远吗？', py: 'Yuǎn ma?', vi: 'Có xa không?' },
      { who: 'Người đi đường', zh: '不远，走十分钟。', py: 'Bù yuǎn, zǒu shí fēnzhōng.', vi: 'Không xa, đi bộ 10 phút.' },
      { who: 'Khách', zh: '谢谢您！', py: 'Xièxie nín!', vi: 'Cảm ơn bác!' },
      { who: 'Người đi đường', zh: '不客气。', py: 'Bú kèqi.', vi: 'Không có gì.' },
    ],
    write: ['在', '住', '学', '校', '前', '后'],
  },
  {
    id: 'hsk1-09', title: 'Thời tiết và khả năng', titleZh: '天气怎么样', video: null,
    goal: 'Nói thời tiết, nói mình biết làm gì với 会 / 能.',
    vocab: [
      { hz: '天气', py: 'tiānqì', vi: 'thời tiết', hv: 'thiên khí', ex: { zh: '今天天气很好。', py: 'Jīntiān tiānqì hěn hǎo.', vi: 'Hôm nay trời đẹp.' } },
      { hz: '怎么样', py: 'zěnmeyàng', vi: 'thế nào', hv: 'chẩm ma dạng', ex: { zh: '明天天气怎么样？', py: 'Míngtiān tiānqì zěnmeyàng?', vi: 'Thời tiết mai thế nào?' } },
      { hz: '冷', py: 'lěng', vi: 'lạnh', hv: 'lãnh', ex: { zh: '北京冬天很冷。', py: 'Běijīng dōngtiān hěn lěng.', vi: 'Mùa đông Bắc Kinh rất lạnh.' } },
      { hz: '热', py: 'rè', vi: 'nóng', hv: 'nhiệt', ex: { zh: '今天太热了。', py: 'Jīntiān tài rè le.', vi: 'Hôm nay nóng quá.' } },
      { hz: '下雨', py: 'xià yǔ', vi: 'mưa', hv: 'hạ vũ', ex: { zh: '明天会下雨。', py: 'Míngtiān huì xià yǔ.', vi: 'Mai sẽ mưa.' } },
      { hz: '会', py: 'huì', vi: 'biết (học mới biết); sẽ', hv: 'hội', ex: { zh: '我会说汉语。', py: 'Wǒ huì shuō Hànyǔ.', vi: 'Tôi biết nói tiếng Trung.' } },
      { hz: '能', py: 'néng', vi: 'có thể', hv: 'năng', ex: { zh: '你能来吗？', py: 'Nǐ néng lái ma?', vi: 'Bạn đến được không?' } },
      { hz: '说', py: 'shuō', vi: 'nói', hv: 'thuyết', ex: { zh: '请再说一遍。', py: 'Qǐng zài shuō yí biàn.', vi: 'Xin nói lại một lần nữa.' } },
      { hz: '汉语', py: 'Hànyǔ', vi: 'tiếng Trung', hv: 'Hán ngữ', ex: { zh: '汉语不太难。', py: 'Hànyǔ bú tài nán.', vi: 'Tiếng Trung không khó lắm.' } },
      { hz: '字', py: 'zì', vi: 'chữ', hv: 'tự', ex: { zh: '这个字怎么读？', py: 'Zhège zì zěnme dú?', vi: 'Chữ này đọc thế nào?' } },
      { hz: '写', py: 'xiě', vi: 'viết', hv: 'tả', ex: { zh: '我会写汉字。', py: 'Wǒ huì xiě Hànzì.', vi: 'Tôi biết viết chữ Hán.' } },
      { hz: '读', py: 'dú', vi: 'đọc', hv: 'độc', ex: { zh: '请读一下。', py: 'Qǐng dú yíxià.', vi: 'Mời đọc thử.' } },
    ],
    grammar: [
      { point: '会 + động từ', explain: 'Biết làm gì nhờ học. Cũng dùng để nói khả năng sẽ xảy ra: 会下雨 (sẽ mưa).', examples: [
        { zh: '我会写这个字。', py: 'Wǒ huì xiě zhège zì.', vi: 'Tôi biết viết chữ này.' }, { zh: '他不会说汉语。', py: 'Tā bú huì shuō Hànyǔ.', vi: 'Anh ấy không biết nói tiếng Trung.' }] },
      { point: 'Tính từ làm vị ngữ: 很 + tính từ', explain: 'Không dùng 是 trước tính từ. Nói 天气很好, không nói 天气是好. 很 ở đây gần như chỉ để câu tròn, không nhấn “rất”.', examples: [
        { zh: '今天很冷。', py: 'Jīntiān hěn lěng.', vi: 'Hôm nay lạnh.' }, { zh: '汉语不难。', py: 'Hànyǔ bù nán.', vi: 'Tiếng Trung không khó.' }] },
    ],
    dialogue: [
      { who: 'Linh', zh: '明天天气怎么样？', py: 'Míngtiān tiānqì zěnmeyàng?', vi: 'Thời tiết mai thế nào?' },
      { who: 'Đức', zh: '明天会下雨，很冷。', py: 'Míngtiān huì xià yǔ, hěn lěng.', vi: 'Mai sẽ mưa, lạnh lắm.' },
      { who: 'Linh', zh: '你会说汉语吗？', py: 'Nǐ huì shuō Hànyǔ ma?', vi: 'Bạn biết nói tiếng Trung không?' },
      { who: 'Đức', zh: '会一点儿。我也会写汉字。', py: 'Huì yìdiǎnr. Wǒ yě huì xiě Hànzì.', vi: 'Biết một chút. Mình cũng biết viết chữ Hán.' },
      { who: 'Linh', zh: '明天你能来我家吗？', py: 'Míngtiān nǐ néng lái wǒ jiā ma?', vi: 'Mai bạn đến nhà mình được không?' },
      { who: 'Đức', zh: '能！下午见。', py: 'Néng! Xiàwǔ jiàn.', vi: 'Được! Hẹn chiều mai.' },
    ],
    write: ['天', '气', '冷', '热', '会', '写'],
  },
  {
    id: 'hsk1-10', title: 'Đi lại và gọi điện', titleZh: '我坐出租车去', video: null,
    goal: 'Nói phương tiện đi lại, gọi điện thoại hẹn gặp.',
    vocab: [
      { hz: '去', py: 'qù', vi: 'đi (đến đâu)', hv: 'khứ', ex: { zh: '我去北京。', py: 'Wǒ qù Běijīng.', vi: 'Tôi đi Bắc Kinh.' } },
      { hz: '来', py: 'lái', vi: 'đến', hv: 'lai', ex: { zh: '你什么时候来？', py: 'Nǐ shénme shíhou lái?', vi: 'Khi nào bạn đến?' } },
      { hz: '回', py: 'huí', vi: 'về', hv: 'hồi', ex: { zh: '我回家了。', py: 'Wǒ huí jiā le.', vi: 'Tôi về nhà rồi.' } },
      { hz: '坐', py: 'zuò', vi: 'ngồi; đi (xe)', hv: 'tọa', ex: { zh: '我坐飞机去。', py: 'Wǒ zuò fēijī qù.', vi: 'Tôi đi máy bay.' } },
      { hz: '开', py: 'kāi', vi: 'lái; mở', hv: 'khai', ex: { zh: '他会开车。', py: 'Tā huì kāi chē.', vi: 'Anh ấy biết lái xe.' } },
      { hz: '出租车', py: 'chūzūchē', vi: 'taxi', hv: 'xuất tô xa', ex: { zh: '我们坐出租车吧。', py: 'Wǒmen zuò chūzūchē ba.', vi: 'Mình đi taxi nhé.' } },
      { hz: '飞机', py: 'fēijī', vi: 'máy bay', hv: 'phi cơ', ex: { zh: '飞机几点到？', py: 'Fēijī jǐ diǎn dào?', vi: 'Máy bay mấy giờ đến?' } },
      { hz: '打电话', py: 'dǎ diànhuà', vi: 'gọi điện thoại', hv: 'đả điện thoại', ex: { zh: '我给妈妈打电话。', py: 'Wǒ gěi māma dǎ diànhuà.', vi: 'Tôi gọi điện cho mẹ.' } },
      { hz: '喂', py: 'wéi', vi: 'alô', hv: 'uy', ex: { zh: '喂，你好！', py: 'Wéi, nǐ hǎo!', vi: 'Alô, xin chào!' } },
      { hz: '看见', py: 'kànjiàn', vi: 'nhìn thấy', hv: 'khán kiến', ex: { zh: '我看见他了。', py: 'Wǒ kànjiàn tā le.', vi: 'Tôi thấy anh ấy rồi.' } },
      { hz: '听', py: 'tīng', vi: 'nghe', hv: 'thính', ex: { zh: '你听，下雨了。', py: 'Nǐ tīng, xià yǔ le.', vi: 'Bạn nghe này, mưa rồi.' } },
      { hz: '时候', py: 'shíhou', vi: 'lúc, khi', hv: 'thời hậu', ex: { zh: '你什么时候回家？', py: 'Nǐ shénme shíhou huí jiā?', vi: 'Khi nào bạn về nhà?' } },
    ],
    grammar: [
      { point: '坐 + phương tiện + 去 + nơi', explain: 'Cách đi đặt trước, đích đến đặt sau.', examples: [
        { zh: '我坐出租车去医院。', py: 'Wǒ zuò chūzūchē qù yīyuàn.', vi: 'Tôi đi taxi đến bệnh viện.' }, { zh: '他坐飞机回越南。', py: 'Tā zuò fēijī huí Yuènán.', vi: 'Anh ấy bay về Việt Nam.' }] },
      { point: '了 – việc đã xảy ra', explain: '了 cuối câu báo việc đã xảy ra hoặc tình hình đã đổi. Phủ định dùng 没 + động từ, bỏ 了.', examples: [
        { zh: '他来了。', py: 'Tā lái le.', vi: 'Anh ấy đến rồi.' }, { zh: '我没看见他。', py: 'Wǒ méi kànjiàn tā.', vi: 'Tôi không thấy anh ấy.' }] },
    ],
    dialogue: [
      { who: 'Nam', zh: '喂，你好！你现在在哪儿？', py: 'Wéi, nǐ hǎo! Nǐ xiànzài zài nǎr?', vi: 'Alô, chào bạn! Giờ bạn đang ở đâu?' },
      { who: 'Vy', zh: '我在火车站。', py: 'Wǒ zài huǒchēzhàn.', vi: 'Mình đang ở ga tàu.' },
      { who: 'Nam', zh: '你什么时候来我家？', py: 'Nǐ shénme shíhou lái wǒ jiā?', vi: 'Khi nào bạn đến nhà mình?' },
      { who: 'Vy', zh: '我坐出租车去，二十分钟。', py: 'Wǒ zuò chūzūchē qù, èrshí fēnzhōng.', vi: 'Mình đi taxi, hai mươi phút.' },
      { who: 'Nam', zh: '好，我在家等你。', py: 'Hǎo, wǒ zài jiā děng nǐ.', vi: 'Được, mình ở nhà đợi bạn.' },
      { who: 'Vy', zh: '好的，一会儿见！', py: 'Hǎo de, yíhuìr jiàn!', vi: 'Ok, lát gặp nhé!' },
    ],
    write: ['去', '来', '回', '坐', '车', '电'],
  },
  ]
});
