/* HSK 1 – Nhập môn giao tiếp (Claude soạn) */
(window.ZH = window.ZH || { levels: [] }).levels.push({
  id: 'hsk1', order: 2.5, color: '#C8261C',
  title: 'HSK 1 – Giao tiếp cơ bản',
  desc: "Đủ toàn bộ 150 từ HSK 1 (chuẩn HSK 2.0) trong 15 bài: chào hỏi, số đếm, tiền và số điện thoại, gia đình, ăn uống, thời gian.",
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
    id: 'hsk1-03', title: 'Số đếm và tuổi', titleZh: '你今年几岁', video: 'assets/video/hsk1-03.mp4',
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
    id: "hsk1-03b",
    title: "Số lớn, tiền và số điện thoại",
    titleZh: "一百、一千、一万",
    video: "assets/video/hsk1-03b.mp4",
    goal: "Đọc số từ 0 đến hàng vạn, phân biệt 二 và 两, đọc giá tiền và số điện thoại.",
    vocab: [
      {
        hz: "零",
        py: "líng",
        vi: "số không",
        hv: "linh",
        ex: {
          zh: "一百零五",
          py: "yìbǎi líng wǔ",
          vi: "một trăm linh năm"
        }
      },
      {
        hz: "百",
        py: "bǎi",
        vi: "trăm",
        hv: "bách",
        ex: {
          zh: "三百个学生",
          py: "sānbǎi ge xuésheng",
          vi: "ba trăm học sinh"
        }
      },
      {
        hz: "千",
        py: "qiān",
        vi: "nghìn",
        hv: "thiên",
        ex: {
          zh: "两千块",
          py: "liǎngqiān kuài",
          vi: "hai nghìn tệ"
        }
      },
      {
        hz: "万",
        py: "wàn",
        vi: "vạn, mười nghìn",
        hv: "vạn",
        ex: {
          zh: "一万块",
          py: "yíwàn kuài",
          vi: "mười nghìn tệ"
        }
      },
      {
        hz: "两",
        py: "liǎng",
        vi: "hai (đi với lượng từ)",
        hv: "lưỡng",
        ex: {
          zh: "我有两个孩子。",
          py: "Wǒ yǒu liǎng ge háizi.",
          vi: "Tôi có hai đứa con."
        }
      },
      {
        hz: "第",
        py: "dì",
        vi: "thứ (số thứ tự)",
        hv: "đệ",
        ex: {
          zh: "这是我第一次来中国。",
          py: "Zhè shì wǒ dì-yī cì lái Zhōngguó.",
          vi: "Đây là lần đầu tôi đến Trung Quốc."
        }
      },
      {
        hz: "元",
        py: "yuán",
        vi: "đồng tệ (chữ viết)",
        hv: "nguyên",
        ex: {
          zh: "一共八十元。",
          py: "Yígòng bāshí yuán.",
          vi: "Tổng cộng tám mươi tệ."
        }
      },
      {
        hz: "毛",
        py: "máo",
        vi: "hào (1/10 tệ, nói)",
        hv: "mao",
        ex: {
          zh: "三块五毛",
          py: "sān kuài wǔ máo",
          vi: "ba tệ năm hào"
        }
      },
      {
        hz: "号码",
        py: "hàomǎ",
        vi: "số (điện thoại, phòng…)",
        hv: "hiệu mã",
        ex: {
          zh: "你的电话号码是多少？",
          py: "Nǐ de diànhuà hàomǎ shì duōshao?",
          vi: "Số điện thoại của bạn là bao nhiêu?"
        }
      },
      {
        hz: "手机",
        py: "shǒujī",
        vi: "điện thoại di động",
        hv: "thủ cơ",
        ex: {
          zh: "我的手机没电了。",
          py: "Wǒ de shǒujī méi diàn le.",
          vi: "Điện thoại tôi hết pin rồi."
        }
      },
      {
        hz: "半",
        py: "bàn",
        vi: "rưỡi, một nửa",
        hv: "bán",
        ex: {
          zh: "两块半",
          py: "liǎng kuài bàn",
          vi: "hai tệ rưỡi"
        }
      }
    ],
    grammar: [
      {
        point: "百, 千, 万 và số 0",
        explain: "Ghép từ lớn đến nhỏ như tiếng Việt: 三百五十 = 350. Chữ số 0 ở giữa đọc là 零: 一百零五 = 105. Người Trung Quốc đếm theo vạn (万 = 10.000), không theo nghìn: 十万 = 100.000, 一百万 = 1.000.000. Trước 百, 千, 万 thường nói 一: 一百, không nói 百 một mình.",
        examples: [
          {
            zh: "我们学校有一千二百个学生。",
            py: "Wǒmen xuéxiào yǒu yìqiān èrbǎi ge xuésheng.",
            vi: "Trường chúng tôi có 1.200 học sinh."
          },
          {
            zh: "这个电脑五千八百块。",
            py: "Zhège diànnǎo wǔqiān bābǎi kuài.",
            vi: "Cái máy tính này 5.800 tệ."
          }
        ]
      },
      {
        point: "二 hay 两",
        explain: "Đếm số, số thứ tự, số điện thoại, số trong 十二, 二十 thì dùng 二. Trước lượng từ (个, 本, 块…) nói \"hai cái, hai quyển\" thì dùng 两. Trước 百, 千, 万 dùng được cả hai, nói 两 tự nhiên hơn.",
        examples: [
          {
            zh: "我买两本书。",
            py: "Wǒ mǎi liǎng běn shū.",
            vi: "Tôi mua hai quyển sách."
          },
          {
            zh: "今天是二月二号。",
            py: "Jīntiān shì èr yuè èr hào.",
            vi: "Hôm nay là ngày 2 tháng 2."
          }
        ]
      },
      {
        point: "Đọc giá tiền và số điện thoại",
        explain: "Nói giá dùng 块 (= 元) và 毛 (= 角, 1/10 tệ): 3,50 tệ là 三块五 (bỏ được 毛 ở cuối). Giá trên bảng thường viết 元. Số điện thoại đọc từng chữ số, và số 1 đọc là yāo cho khỏi nhầm với 7 (qī): 138 đọc là yāo sān bā. Mẹo đi chợ: người Trung Quốc ra số bằng một bàn tay. 6 = ngón cái và ngón út, 7 = chụm ba đầu ngón, 8 = ngón cái và ngón trỏ (hình chữ L), 9 = ngón trỏ cong, 10 = nắm tay hoặc bắt chéo hai ngón trỏ. Đừng giơ hai tay như người Việt.",
        examples: [
          {
            zh: "一杯茶十二块五。",
            py: "Yì bēi chá shí'èr kuài wǔ.",
            vi: "Một cốc trà 12,5 tệ."
          },
          {
            zh: "我的手机号码是一三八…",
            py: "Wǒ de shǒujī hàomǎ shì yāo sān bā …",
            vi: "Số điện thoại của tôi là 138…"
          }
        ]
      }
    ],
    dialogue: [
      {
        who: "Lan",
        zh: "这个杯子多少钱？",
        py: "Zhège bēizi duōshao qián?",
        vi: "Cái cốc này bao nhiêu tiền?"
      },
      {
        who: "老板",
        zh: "二十八块五。",
        py: "Èrshíbā kuài wǔ.",
        vi: "Hai mươi tám tệ rưỡi."
      },
      {
        who: "Lan",
        zh: "我要两个，一共多少钱？",
        py: "Wǒ yào liǎng ge, yígòng duōshao qián?",
        vi: "Tôi lấy hai cái, tổng cộng bao nhiêu?"
      },
      {
        who: "老板",
        zh: "一共五十七块。",
        py: "Yígòng wǔshíqī kuài.",
        vi: "Tổng cộng năm mươi bảy tệ."
      },
      {
        who: "Lan",
        zh: "我第一次来，可以给我你的电话号码吗？",
        py: "Wǒ dì-yī cì lái, kěyǐ gěi wǒ nǐ de diànhuà hàomǎ ma?",
        vi: "Tôi đến lần đầu, cho tôi số điện thoại của anh được không?"
      },
      {
        who: "老板",
        zh: "可以，一三九，零五二七，六六八八。",
        py: "Kěyǐ, yāo sān jiǔ, líng wǔ èr qī, liù liù bā bā.",
        vi: "Được, 139 0527 6688."
      },
      {
        who: "Lan",
        zh: "一三九零五二七六六八八，对吗？",
        py: "Yāo sān jiǔ líng wǔ èr qī liù liù bā bā, duì ma?",
        vi: "13905276688, đúng không?"
      },
      {
        who: "老板",
        zh: "对！欢迎下次再来。",
        py: "Duì! Huānyíng xià cì zài lái.",
        vi: "Đúng! Lần sau lại đến nhé."
      }
    ],
    write: [
      "百",
      "千",
      "万",
      "两",
      "零",
      "第"
    ]
  },
  {
    id: 'hsk1-04', title: 'Gia đình', titleZh: '我的家', video: 'assets/video/hsk1-04.mp4',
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
    id: 'hsk1-05', title: 'Ngày giờ', titleZh: '现在几点', video: 'assets/video/hsk1-05.mp4',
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
    id: 'hsk1-08', title: 'Hỏi đường, nơi chốn', titleZh: '你住在哪儿', video: 'assets/video/hsk1-08.mp4',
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
    id: 'hsk1-09', title: 'Thời tiết và khả năng', titleZh: '天气怎么样', video: 'assets/video/hsk1-09.mp4',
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
    id: 'hsk1-10', title: 'Đi lại và gọi điện', titleZh: '我坐出租车去', video: 'assets/video/hsk1-10.mp4',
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
{
  "id": "hsk1-11",
  "title": "Cùng bạn học đọc sách",
  "titleZh": "我们学习",
  "goal": "Nói về sách và việc học, dùng 都 để nói về cả nhóm và 哪 để hỏi lựa chọn.",
  "video": "assets/video/hsk1-11.mp4",
  "vocab": [
    {
      "hz": "本",
      "py": "běn",
      "vi": "quyển (lượng từ)",
      "hv": "bản",
      "ex": {
        "zh": "我有三本书。",
        "py": "Wǒ yǒu sān běn shū.",
        "vi": "Tôi có ba quyển sách."
      }
    },
    {
      "hz": "不",
      "py": "bù",
      "vi": "không",
      "hv": "bất",
      "ex": {
        "zh": "我不喝茶。",
        "py": "Wǒ bù hē chá.",
        "vi": "Tôi không uống trà."
      }
    },
    {
      "hz": "都",
      "py": "dōu",
      "vi": "đều",
      "hv": "đô",
      "ex": {
        "zh": "我们都学习汉语。",
        "py": "Wǒmen dōu xuéxí Hànyǔ.",
        "vi": "Chúng tôi đều học tiếng Trung."
      }
    },
    {
      "hz": "很",
      "py": "hěn",
      "vi": "rất",
      "hv": "ngận",
      "ex": {
        "zh": "这本书很好。",
        "py": "Zhè běn shū hěn hǎo.",
        "vi": "Quyển sách này rất hay."
      }
    },
    {
      "hz": "吗",
      "py": "ma",
      "vi": "trợ từ hỏi có/không",
      "hv": "ma",
      "ex": {
        "zh": "这是你的书吗？",
        "py": "Zhè shì nǐ de shū ma?",
        "vi": "Đây là sách của bạn à?"
      }
    },
    {
      "hz": "哪",
      "py": "nǎ",
      "vi": "nào",
      "hv": "ná",
      "ex": {
        "zh": "你读哪本书？",
        "py": "Nǐ dú nǎ běn shū?",
        "vi": "Bạn đọc quyển sách nào?"
      }
    },
    {
      "hz": "书",
      "py": "shū",
      "vi": "sách",
      "hv": "thư",
      "ex": {
        "zh": "这本书是老师的。",
        "py": "Zhè běn shū shì lǎoshī de.",
        "vi": "Quyển sách này là của giáo viên."
      }
    },
    {
      "hz": "同学",
      "py": "tóngxué",
      "vi": "bạn học",
      "hv": "đồng học",
      "ex": {
        "zh": "我的同学会写这个字。",
        "py": "Wǒ de tóngxué huì xiě zhè ge zì.",
        "vi": "Bạn học của tôi biết viết chữ này."
      }
    },
    {
      "hz": "我们",
      "py": "wǒmen",
      "vi": "chúng tôi, chúng ta",
      "hv": "ngã môn",
      "ex": {
        "zh": "我们上午去学校。",
        "py": "Wǒmen shàngwǔ qù xuéxiào.",
        "vi": "Chúng tôi đến trường vào buổi sáng."
      }
    },
    {
      "hz": "学习",
      "py": "xuéxí",
      "vi": "học, học tập",
      "hv": "học tập",
      "ex": {
        "zh": "我在家学习汉语。",
        "py": "Wǒ zài jiā xuéxí Hànyǔ.",
        "vi": "Tôi học tiếng Trung ở nhà."
      }
    }
  ],
  "grammar": [
    {
      "point": "Chủ ngữ số nhiều + 都 + vị ngữ",
      "explain": "都 nghĩa là “đều”, đứng sau nhóm người/vật được nói đến và trước động từ hoặc tính từ. Không đặt 都 cuối câu theo thói quen dịch từng từ.",
      "examples": [
        {
          "zh": "我们都认识他。",
          "py": "Wǒmen dōu rènshi tā.",
          "vi": "Chúng tôi đều quen anh ấy."
        },
        {
          "zh": "这些书都很好。",
          "py": "Zhèxiē shū dōu hěn hǎo.",
          "vi": "Những quyển sách này đều rất hay."
        }
      ]
    },
    {
      "point": "哪 + lượng từ + danh từ？",
      "explain": "哪 hỏi “nào” khi chọn trong một nhóm. Giữ từ hỏi ở vị trí thông tin cần hỏi; có 哪 thì không thêm 吗 ở cuối câu.",
      "examples": [
        {
          "zh": "哪本书是你的？",
          "py": "Nǎ běn shū shì nǐ de?",
          "vi": "Quyển sách nào là của bạn?"
        },
        {
          "zh": "哪个学生是你的朋友？",
          "py": "Nǎ ge xuésheng shì nǐ de péngyou?",
          "vi": "Học sinh nào là bạn của bạn?"
        }
      ]
    }
  ],
  "dialogue": [
    {
      "who": "Lan (Việt Nam)",
      "zh": "这是你的书吗？",
      "py": "Zhè shì nǐ de shū ma?",
      "vi": "Đây là sách của bạn à?"
    },
    {
      "who": "Lý Minh (Trung Quốc)",
      "zh": "是，我有三本书。",
      "py": "Shì, wǒ yǒu sān běn shū.",
      "vi": "Đúng, mình có ba quyển sách."
    },
    {
      "who": "Lan (Việt Nam)",
      "zh": "你今天读哪本书？",
      "py": "Nǐ jīntiān dú nǎ běn shū?",
      "vi": "Hôm nay bạn đọc quyển nào?"
    },
    {
      "who": "Lý Minh (Trung Quốc)",
      "zh": "我读这本，这本书很好。",
      "py": "Wǒ dú zhè běn, zhè běn shū hěn hǎo.",
      "vi": "Mình đọc quyển này, quyển này rất hay."
    },
    {
      "who": "Lan (Việt Nam)",
      "zh": "你的同学都学习汉语吗？",
      "py": "Nǐ de tóngxué dōu xuéxí Hànyǔ ma?",
      "vi": "Các bạn học của bạn đều học tiếng Trung à?"
    },
    {
      "who": "Lý Minh (Trung Quốc)",
      "zh": "是，我们都学习汉语。",
      "py": "Shì, wǒmen dōu xuéxí Hànyǔ.",
      "vi": "Đúng, chúng mình đều học tiếng Trung."
    },
    {
      "who": "Lan (Việt Nam)",
      "zh": "你下午去学校吗？",
      "py": "Nǐ xiàwǔ qù xuéxiào ma?",
      "vi": "Chiều bạn đến trường không?"
    },
    {
      "who": "Lý Minh (Trung Quốc)",
      "zh": "不去，我在家读书。",
      "py": "Bú qù, wǒ zài jiā dúshū.",
      "vi": "Không, mình đọc sách ở nhà."
    }
  ],
  "write": [
    "本",
    "不",
    "都",
    "书",
    "同",
    "学"
  ]
},
{
  "id": "hsk1-12",
  "title": "Đến thăm nhà bạn",
  "titleZh": "谁的小猫",
  "goal": "Giới thiệu người và thú cưng, hỏi ai là chủ và nối hai danh từ bằng 和.",
  "video": "assets/video/hsk1-12.mp4",
  "vocab": [
    {
      "hz": "爱",
      "py": "ài",
      "vi": "yêu",
      "hv": "ái",
      "ex": {
        "zh": "我爱我的家。",
        "py": "Wǒ ài wǒ de jiā.",
        "vi": "Tôi yêu gia đình mình."
      }
    },
    {
      "hz": "大",
      "py": "dà",
      "vi": "to, lớn",
      "hv": "đại",
      "ex": {
        "zh": "你家的狗很大。",
        "py": "Nǐ jiā de gǒu hěn dà.",
        "vi": "Chó nhà bạn to quá."
      }
    },
    {
      "hz": "狗",
      "py": "gǒu",
      "vi": "chó",
      "hv": "cẩu",
      "ex": {
        "zh": "我朋友的狗在家。",
        "py": "Wǒ péngyou de gǒu zài jiā.",
        "vi": "Chó của bạn tôi ở nhà."
      }
    },
    {
      "hz": "猫",
      "py": "māo",
      "vi": "mèo",
      "hv": "miêu",
      "ex": {
        "zh": "小猫在椅子下。",
        "py": "Xiǎo māo zài yǐzi xià.",
        "vi": "Mèo con ở dưới ghế."
      }
    },
    {
      "hz": "漂亮",
      "py": "piàoliang",
      "vi": "đẹp",
      "hv": "phiêu lượng",
      "ex": {
        "zh": "你的猫很漂亮。",
        "py": "Nǐ de māo hěn piàoliang.",
        "vi": "Mèo của bạn đẹp quá."
      }
    },
    {
      "hz": "他",
      "py": "tā",
      "vi": "anh ấy, cậu ấy",
      "hv": "tha",
      "ex": {
        "zh": "他是我的同学。",
        "py": "Tā shì wǒ de tóngxué.",
        "vi": "Cậu ấy là bạn học của tôi."
      }
    },
    {
      "hz": "她",
      "py": "tā",
      "vi": "cô ấy, chị ấy",
      "hv": "tha",
      "ex": {
        "zh": "她喜欢小猫。",
        "py": "Tā xǐhuan xiǎo māo.",
        "vi": "Cô ấy thích mèo con."
      }
    },
    {
      "hz": "谁",
      "py": "shéi",
      "vi": "ai",
      "hv": "thùy",
      "ex": {
        "zh": "谁在你家？",
        "py": "Shéi zài nǐ jiā?",
        "vi": "Ai đang ở nhà bạn?"
      }
    },
    {
      "hz": "小",
      "py": "xiǎo",
      "vi": "nhỏ, bé",
      "hv": "tiểu",
      "ex": {
        "zh": "我家的猫很小。",
        "py": "Wǒ jiā de māo hěn xiǎo.",
        "vi": "Mèo nhà tôi rất nhỏ."
      }
    },
    {
      "hz": "呢",
      "py": "ne",
      "vi": "còn… thì sao?",
      "hv": "ni",
      "ex": {
        "zh": "你的狗呢？",
        "py": "Nǐ de gǒu ne?",
        "vi": "Còn chó của bạn đâu?"
      }
    }
  ],
  "grammar": [
    {
      "point": "谁 thay cho người cần hỏi",
      "explain": "谁 đứng đúng chỗ của người chưa biết: làm chủ ngữ hoặc tân ngữ đều được. Không thêm 吗 vào câu đã có 谁. 谁的 hỏi “của ai”.",
      "examples": [
        {
          "zh": "谁喜欢猫？",
          "py": "Shéi xǐhuan māo?",
          "vi": "Ai thích mèo?"
        },
        {
          "zh": "这是谁的狗？",
          "py": "Zhè shì shéi de gǒu?",
          "vi": "Đây là chó của ai?"
        }
      ]
    },
    {
      "point": "Danh từ + 和 + danh từ",
      "explain": "和 nối hai danh từ hoặc đại từ: “và”. Không dùng 和 để nối tùy ý hai câu hoàn chỉnh như từ “và” trong tiếng Việt.",
      "examples": [
        {
          "zh": "我和她是朋友。",
          "py": "Wǒ hé tā shì péngyou.",
          "vi": "Tôi và cô ấy là bạn."
        },
        {
          "zh": "猫和狗都在家。",
          "py": "Māo hé gǒu dōu zài jiā.",
          "vi": "Mèo và chó đều ở nhà."
        }
      ]
    }
  ],
  "dialogue": [
    {
      "who": "Lan (Việt Nam)",
      "zh": "谁在你家？",
      "py": "Shéi zài nǐ jiā?",
      "vi": "Ai đang ở nhà bạn?"
    },
    {
      "who": "Lý Minh (Trung Quốc)",
      "zh": "我的同学，他叫王明。",
      "py": "Wǒ de tóngxué, tā jiào Wáng Míng.",
      "vi": "Bạn học của mình, cậu ấy tên Vương Minh."
    },
    {
      "who": "Lan (Việt Nam)",
      "zh": "他有猫吗？",
      "py": "Tā yǒu māo ma?",
      "vi": "Cậu ấy có mèo không?"
    },
    {
      "who": "Lý Minh (Trung Quốc)",
      "zh": "有，他的猫很小，很漂亮。",
      "py": "Yǒu, tā de māo hěn xiǎo, hěn piàoliang.",
      "vi": "Có, mèo của cậu ấy nhỏ và rất đẹp."
    },
    {
      "who": "Lan (Việt Nam)",
      "zh": "你的狗呢？",
      "py": "Nǐ de gǒu ne?",
      "vi": "Còn chó của bạn đâu?"
    },
    {
      "who": "Lý Minh (Trung Quốc)",
      "zh": "在家，我的狗很大。",
      "py": "Zài jiā, wǒ de gǒu hěn dà.",
      "vi": "Ở nhà, chó của mình rất to."
    },
    {
      "who": "Lan (Việt Nam)",
      "zh": "我妈妈爱猫，她的猫很漂亮。",
      "py": "Wǒ māma ài māo, tā de māo hěn piàoliang.",
      "vi": "Mẹ mình yêu mèo, mèo của mẹ rất đẹp."
    },
    {
      "who": "Lý Minh (Trung Quốc)",
      "zh": "我妈妈和你妈妈都喜欢猫。",
      "py": "Wǒ māma hé nǐ māma dōu xǐhuan māo.",
      "vi": "Mẹ mình và mẹ bạn đều thích mèo."
    }
  ],
  "write": [
    "爱",
    "大",
    "狗",
    "猫",
    "他",
    "小"
  ]
},
{
  "id": "hsk1-13",
  "title": "Một buổi chiều ở nhà",
  "titleZh": "在家看电影",
  "goal": "Nói vị trí đồ vật trên/dưới và diễn đạt việc mình không làm.",
  "video": "assets/video/hsk1-13.mp4",
  "vocab": [
    {
      "hz": "电脑",
      "py": "diànnǎo",
      "vi": "máy tính",
      "hv": "điện não",
      "ex": {
        "zh": "我的电脑在桌子上。",
        "py": "Wǒ de diànnǎo zài zhuōzi shàng.",
        "vi": "Máy tính của tôi ở trên bàn."
      }
    },
    {
      "hz": "电视",
      "py": "diànshì",
      "vi": "ti vi",
      "hv": "điện thị",
      "ex": {
        "zh": "爸爸下午看电视。",
        "py": "Bàba xiàwǔ kàn diànshì.",
        "vi": "Buổi chiều bố xem ti vi."
      }
    },
    {
      "hz": "电影",
      "py": "diànyǐng",
      "vi": "phim",
      "hv": "điện ảnh",
      "ex": {
        "zh": "这个电影很好。",
        "py": "Zhè ge diànyǐng hěn hǎo.",
        "vi": "Bộ phim này rất hay."
      }
    },
    {
      "hz": "看",
      "py": "kàn",
      "vi": "xem, nhìn, đọc",
      "hv": "khán",
      "ex": {
        "zh": "我在家看书。",
        "py": "Wǒ zài jiā kànshū.",
        "vi": "Tôi đọc sách ở nhà."
      }
    },
    {
      "hz": "上",
      "py": "shàng",
      "vi": "trên",
      "hv": "thượng",
      "ex": {
        "zh": "桌子上有三本书。",
        "py": "Zhuōzi shàng yǒu sān běn shū.",
        "vi": "Trên bàn có ba quyển sách."
      }
    },
    {
      "hz": "下",
      "py": "xià",
      "vi": "dưới",
      "hv": "hạ",
      "ex": {
        "zh": "猫在桌子下睡觉。",
        "py": "Māo zài zhuōzi xià shuìjiào.",
        "vi": "Mèo ngủ dưới bàn."
      }
    },
    {
      "hz": "睡觉",
      "py": "shuìjiào",
      "vi": "ngủ",
      "hv": "thụy giác",
      "ex": {
        "zh": "我中午不睡觉。",
        "py": "Wǒ zhōngwǔ bú shuìjiào.",
        "vi": "Tôi không ngủ trưa."
      }
    },
    {
      "hz": "椅子",
      "py": "yǐzi",
      "vi": "ghế",
      "hv": "ỷ tử",
      "ex": {
        "zh": "我的椅子在桌子后面。",
        "py": "Wǒ de yǐzi zài zhuōzi hòumiàn.",
        "vi": "Ghế của tôi ở sau bàn."
      }
    },
    {
      "hz": "桌子",
      "py": "zhuōzi",
      "vi": "bàn",
      "hv": "trác tử",
      "ex": {
        "zh": "你家的桌子很大。",
        "py": "Nǐ jiā de zhuōzi hěn dà.",
        "vi": "Bàn nhà bạn rất to."
      }
    },
    {
      "hz": "了",
      "py": "le",
      "vi": "rồi (trợ từ)",
      "hv": "liễu",
      "ex": {
        "zh": "妈妈回家了。",
        "py": "Māma huí jiā le.",
        "vi": "Mẹ về nhà rồi."
      }
    }
  ],
  "grammar": [
    {
      "point": "Danh từ chỉ vật + 上 / 下",
      "explain": "Đặt 上 hoặc 下 sau đồ vật làm mốc: 桌子上 là “trên bàn”. Thứ tự này ngược tiếng Việt; không nói 上桌子 khi muốn nói vị trí trên bàn.",
      "examples": [
        {
          "zh": "电脑在桌子上。",
          "py": "Diànnǎo zài zhuōzi shàng.",
          "vi": "Máy tính ở trên bàn."
        },
        {
          "zh": "猫在椅子下。",
          "py": "Māo zài yǐzi xià.",
          "vi": "Mèo ở dưới ghế."
        }
      ]
    },
    {
      "point": "不 + động từ: thói quen hoặc ý định phủ định",
      "explain": "不 đứng trước động từ để nói không làm hoặc không muốn làm một việc ở hiện tại/tương lai. Không dùng 不 để phủ định việc đã xảy ra. Trước âm tiết thanh 4, 不 đọc bú: 不看 bú kàn.",
      "examples": [
        {
          "zh": "我不看电视。",
          "py": "Wǒ bú kàn diànshì.",
          "vi": "Tôi không xem ti vi."
        },
        {
          "zh": "我今天不去学校。",
          "py": "Wǒ jīntiān bú qù xuéxiào.",
          "vi": "Hôm nay tôi không đến trường."
        }
      ]
    }
  ],
  "dialogue": [
    {
      "who": "Lan (Việt Nam)",
      "zh": "你下午做什么？",
      "py": "Nǐ xiàwǔ zuò shénme?",
      "vi": "Chiều bạn làm gì?"
    },
    {
      "who": "Lý Minh (Trung Quốc)",
      "zh": "我在家看电影。",
      "py": "Wǒ zài jiā kàn diànyǐng.",
      "vi": "Mình xem phim ở nhà."
    },
    {
      "who": "Lan (Việt Nam)",
      "zh": "你的电脑在哪儿？",
      "py": "Nǐ de diànnǎo zài nǎr?",
      "vi": "Máy tính của bạn ở đâu?"
    },
    {
      "who": "Lý Minh (Trung Quốc)",
      "zh": "在桌子上，书在椅子上。",
      "py": "Zài zhuōzi shàng, shū zài yǐzi shàng.",
      "vi": "Ở trên bàn, sách ở trên ghế."
    },
    {
      "who": "Lan (Việt Nam)",
      "zh": "你的猫呢？",
      "py": "Nǐ de māo ne?",
      "vi": "Mèo của bạn đâu?"
    },
    {
      "who": "Lý Minh (Trung Quốc)",
      "zh": "在桌子下睡觉。",
      "py": "Zài zhuōzi xià shuìjiào.",
      "vi": "Đang ngủ dưới bàn."
    },
    {
      "who": "Lan (Việt Nam)",
      "zh": "我不看电影，我想看电视。",
      "py": "Wǒ bú kàn diànyǐng, wǒ xiǎng kàn diànshì.",
      "vi": "Mình không xem phim, mình muốn xem ti vi."
    },
    {
      "who": "Lý Minh (Trung Quốc)",
      "zh": "好，妈妈回家了，我们去看电视。",
      "py": "Hǎo, māma huí jiā le, wǒmen qù kàn diànshì.",
      "vi": "Được, mẹ về rồi, chúng mình đi xem ti vi."
    }
  ],
  "write": [
    "电",
    "看",
    "上",
    "下",
    "睡",
    "了"
  ]
},
{
  "id": "hsk1-14",
  "title": "Hẹn ăn trưa ở Bắc Kinh",
  "titleZh": "中午吃什么",
  "goal": "Hẹn giờ ăn trưa, mời người khác làm gì và hỏi khả năng tham gia bằng 能.",
  "video": "assets/video/hsk1-14.mp4",
  "vocab": [
    {
      "hz": "北京",
      "py": "Běijīng",
      "vi": "Bắc Kinh",
      "hv": "Bắc Kinh",
      "ex": {
        "zh": "我朋友住在北京。",
        "py": "Wǒ péngyou zhù zài Běijīng.",
        "vi": "Bạn tôi sống ở Bắc Kinh."
      }
    },
    {
      "hz": "水果",
      "py": "shuǐguǒ",
      "vi": "trái cây",
      "hv": "thủy quả",
      "ex": {
        "zh": "我中午想吃水果。",
        "py": "Wǒ zhōngwǔ xiǎng chī shuǐguǒ.",
        "vi": "Buổi trưa tôi muốn ăn trái cây."
      }
    },
    {
      "hz": "先生",
      "py": "xiānsheng",
      "vi": "ông, anh (xưng hô)",
      "hv": "tiên sinh",
      "ex": {
        "zh": "王先生在饭店。",
        "py": "Wáng xiānsheng zài fàndiàn.",
        "vi": "Ông Vương đang ở nhà hàng."
      }
    },
    {
      "hz": "小姐",
      "py": "xiǎojiě",
      "vi": "cô (xưng hô lịch sự)",
      "hv": "tiểu thư",
      "ex": {
        "zh": "李小姐，你好！",
        "py": "Lǐ xiǎojiě, nǐ hǎo!",
        "vi": "Chào cô Lý!"
      }
    },
    {
      "hz": "一点儿",
      "py": "yìdiǎnr",
      "vi": "một chút",
      "hv": "nhất điểm nhi",
      "ex": {
        "zh": "我想喝一点儿水。",
        "py": "Wǒ xiǎng hē yìdiǎnr shuǐ.",
        "vi": "Tôi muốn uống một chút nước."
      }
    },
    {
      "hz": "医生",
      "py": "yīshēng",
      "vi": "bác sĩ",
      "hv": "y sinh",
      "ex": {
        "zh": "这个医生是我的朋友。",
        "py": "Zhè ge yīshēng shì wǒ de péngyou.",
        "vi": "Bác sĩ này là bạn tôi."
      }
    },
    {
      "hz": "怎么",
      "py": "zěnme",
      "vi": "thế nào, bằng cách nào",
      "hv": "chẩm ma",
      "ex": {
        "zh": "这个菜怎么做？",
        "py": "Zhè ge cài zěnme zuò?",
        "vi": "Món này làm thế nào?"
      }
    },
    {
      "hz": "中午",
      "py": "zhōngwǔ",
      "vi": "buổi trưa",
      "hv": "trung ngọ",
      "ex": {
        "zh": "我们中午十二点吃饭。",
        "py": "Wǒmen zhōngwǔ shí'èr diǎn chīfàn.",
        "vi": "Chúng tôi ăn cơm lúc mười hai giờ trưa."
      }
    },
    {
      "hz": "做",
      "py": "zuò",
      "vi": "làm",
      "hv": "tố",
      "ex": {
        "zh": "爸爸在家做饭。",
        "py": "Bàba zài jiā zuòfàn.",
        "vi": "Bố nấu cơm ở nhà."
      }
    }
  ],
  "grammar": [
    {
      "point": "请 + động từ: lời mời, lời nhờ",
      "explain": "请 đứng trước hành động để mời hoặc nhờ lịch sự. Nếu gọi người nghe bằng tên hay chức danh, đặt cách xưng hô trước 请. Không đặt 请 cuối câu như “nhé”.",
      "examples": [
        {
          "zh": "李先生，请坐。",
          "py": "Lǐ xiānsheng, qǐng zuò.",
          "vi": "Ông Lý, mời ông ngồi."
        },
        {
          "zh": "请喝一点儿茶。",
          "py": "Qǐng hē yìdiǎnr chá.",
          "vi": "Mời uống một chút trà."
        }
      ]
    },
    {
      "point": "能 + động từ: điều kiện cho phép",
      "explain": "能 nói một việc có thể làm được trong hoàn cảnh cụ thể, khác 会 nhấn vào kỹ năng đã học. Phủ định là 不能; câu hỏi có thể thêm 吗.",
      "examples": [
        {
          "zh": "你中午能来吗？",
          "py": "Nǐ zhōngwǔ néng lái ma?",
          "vi": "Trưa bạn đến được không?"
        },
        {
          "zh": "我今天不能去北京。",
          "py": "Wǒ jīntiān bù néng qù Běijīng.",
          "vi": "Hôm nay tôi không thể đi Bắc Kinh."
        }
      ]
    }
  ],
  "dialogue": [
    {
      "who": "Lan (Việt Nam)",
      "zh": "王先生是医生吗？",
      "py": "Wáng xiānsheng shì yīshēng ma?",
      "vi": "Ông Vương là bác sĩ à?"
    },
    {
      "who": "Lý Minh (Trung Quốc)",
      "zh": "是，他在北京工作。",
      "py": "Shì, tā zài Běijīng gōngzuò.",
      "vi": "Đúng, ông ấy làm việc ở Bắc Kinh."
    },
    {
      "who": "Lan (Việt Nam)",
      "zh": "他中午能来吃饭吗？",
      "py": "Tā zhōngwǔ néng lái chīfàn ma?",
      "vi": "Trưa ông ấy có đến ăn cơm được không?"
    },
    {
      "who": "Lý Minh (Trung Quốc)",
      "zh": "能，他和李小姐都来。",
      "py": "Néng, tā hé Lǐ xiǎojiě dōu lái.",
      "vi": "Được, ông ấy và cô Lý đều đến."
    },
    {
      "who": "Lan (Việt Nam)",
      "zh": "我们做什么菜？",
      "py": "Wǒmen zuò shénme cài?",
      "vi": "Chúng mình nấu món gì?"
    },
    {
      "who": "Lý Minh (Trung Quốc)",
      "zh": "你想吃什么？",
      "py": "Nǐ xiǎng chī shénme?",
      "vi": "Bạn muốn ăn gì?"
    },
    {
      "who": "Lan (Việt Nam)",
      "zh": "我想吃米饭和一点儿水果。",
      "py": "Wǒ xiǎng chī mǐfàn hé yìdiǎnr shuǐguǒ.",
      "vi": "Mình muốn ăn cơm và một chút trái cây."
    },
    {
      "who": "Lý Minh (Trung Quốc)",
      "zh": "好，我们十二点吃饭。",
      "py": "Hǎo, wǒmen shí'èr diǎn chīfàn.",
      "vi": "Được, chúng mình ăn lúc mười hai giờ."
    }
  ],
  "write": [
    "北",
    "京",
    "果",
    "医",
    "午",
    "做"
  ]
}
  ]
});
