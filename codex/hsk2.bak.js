(window.ZH = window.ZH || { levels: [] }).levels.push({
  id: "hsk2", order: 3, title: "HSK 2 – Sơ cấp", color: "#1890D8",
  desc: "10 bài giao tiếp với từ mới chọn lọc theo HSK 2.0 (hệ 6 cấp); không thay thế toàn bộ danh mục ôn thi.",
  lessons: [
    {
      id: "hsk2-01", title: "Mua quần áo ở chợ", titleZh: "买衣服",
      goal: "Hỏi giá, chọn màu và nói số lượng quần áo khi mua sắm.", video: null,
      vocab: [
        { hz: "贵", py: "guì", vi: "đắt", hv: "quý", ex: { zh: "这件衣服很贵。", py: "Zhè jiàn yīfu hěn guì.", vi: "Bộ quần áo này đắt." } },
        { hz: "便宜", py: "piányi", vi: "rẻ", hv: "tiện nghi", ex: { zh: "那件很便宜。", py: "Nà jiàn hěn piányi.", vi: "Bộ kia rẻ." } },
        { hz: "颜色", py: "yánsè", vi: "màu sắc", hv: "nhan sắc", ex: { zh: "你喜欢什么颜色？", py: "Nǐ xǐhuan shénme yánsè?", vi: "Bạn thích màu gì?" } },
        { hz: "红", py: "hóng", vi: "đỏ", hv: "hồng", ex: { zh: "我要红的。", py: "Wǒ yào hóng de.", vi: "Tôi lấy cái màu đỏ." } },
        { hz: "白", py: "bái", vi: "trắng", hv: "bạch", ex: { zh: "这件衣服是白的。", py: "Zhè jiàn yīfu shì bái de.", vi: "Bộ quần áo này màu trắng." } },
        { hz: "黑", py: "hēi", vi: "đen", hv: "hắc", ex: { zh: "黑的也很好看。", py: "Hēi de yě hěn hǎokàn.", vi: "Cái màu đen cũng đẹp." } },
        { hz: "件", py: "jiàn", vi: "chiếc, bộ (lượng từ)", hv: "kiện", ex: { zh: "我买了两件衣服。", py: "Wǒ mǎi le liǎng jiàn yīfu.", vi: "Tôi đã mua hai bộ quần áo." } },
        { hz: "卖", py: "mài", vi: "bán", hv: "mại", ex: { zh: "这里卖衣服。", py: "Zhèlǐ mài yīfu.", vi: "Ở đây bán quần áo." } }
      ],
      grammar: [
        { point: "Tính từ + 的", explain: "Dùng 的 thay cho danh từ đã rõ trong ngữ cảnh: 红的 là cái màu đỏ.", examples: [{ zh: "我要白的。", py: "Wǒ yào bái de.", vi: "Tôi lấy cái màu trắng." }, { zh: "便宜的在哪儿？", py: "Piányi de zài nǎr?", vi: "Loại rẻ ở đâu?" }] },
        { point: "Số + 件 + 衣服", explain: "件 là lượng từ cho quần áo. Trước lượng từ, dùng 两 khi nói hai món.", examples: [{ zh: "我想买两件衣服。", py: "Wǒ xiǎng mǎi liǎng jiàn yīfu.", vi: "Tôi muốn mua hai bộ quần áo." }, { zh: "这件衣服多少钱？", py: "Zhè jiàn yīfu duōshao qián?", vi: "Bộ quần áo này bao nhiêu tiền?" }] }
      ],
      dialogue: [{ who: "Khách", zh: "这件衣服多少钱？", py: "Zhè jiàn yīfu duōshao qián?", vi: "Bộ quần áo này bao nhiêu tiền?" }, { who: "Người bán", zh: "八十块。你喜欢什么颜色？", py: "Bāshí kuài. Nǐ xǐhuan shénme yánsè?", vi: "Tám mươi tệ. Bạn thích màu gì?" }, { who: "Khách", zh: "我喜欢红的。有便宜的吗？", py: "Wǒ xǐhuan hóng de. Yǒu piányi de ma?", vi: "Tôi thích màu đỏ. Có loại rẻ hơn không?" }, { who: "Người bán", zh: "有，那件五十块。", py: "Yǒu, nà jiàn wǔshí kuài.", vi: "Có, bộ kia năm mươi tệ." }],
      write: ["贵", "红", "白", "卖"]
    },
    {
      id: "hsk2-02", title: "Đi du lịch và hỏi đường", titleZh: "去旅游",
      goal: "Hỏi vị trí nhà ga, sân bay và chọn phương tiện cho chuyến đi.", video: null,
      vocab: [
        { hz: "旅游", py: "lǚyóu", vi: "du lịch", hv: "lữ du", ex: { zh: "我想去越南旅游。", py: "Wǒ xiǎng qù Yuènán lǚyóu.", vi: "Tôi muốn đi du lịch Việt Nam." } },
        { hz: "票", py: "piào", vi: "vé", hv: "phiếu", ex: { zh: "我买了两张票。", py: "Wǒ mǎi le liǎng zhāng piào.", vi: "Tôi đã mua hai vé." } },
        { hz: "机场", py: "jīchǎng", vi: "sân bay", hv: "cơ trường", ex: { zh: "机场在哪儿？", py: "Jīchǎng zài nǎr?", vi: "Sân bay ở đâu?" } },
        { hz: "宾馆", py: "bīnguǎn", vi: "khách sạn", hv: "tân quán", ex: { zh: "我们的宾馆离机场很近。", py: "Wǒmen de bīnguǎn lí jīchǎng hěn jìn.", vi: "Khách sạn của chúng tôi rất gần sân bay." } },
        { hz: "公共汽车", py: "gōnggòng qìchē", vi: "xe buýt", hv: "công cộng khí xa", ex: { zh: "我们坐公共汽车去。", py: "Wǒmen zuò gōnggòng qìchē qù.", vi: "Chúng tôi đi bằng xe buýt." } },
        { hz: "离", py: "lí", vi: "cách (khoảng cách)", hv: "ly", ex: { zh: "我家离学校很近。", py: "Wǒ jiā lí xuéxiào hěn jìn.", vi: "Nhà tôi gần trường." } },
        { hz: "远", py: "yuǎn", vi: "xa", hv: "viễn", ex: { zh: "机场很远。", py: "Jīchǎng hěn yuǎn.", vi: "Sân bay rất xa." } },
        { hz: "近", py: "jìn", vi: "gần", hv: "cận", ex: { zh: "那家饭店很近。", py: "Nà jiā fàndiàn hěn jìn.", vi: "Nhà hàng kia ở gần." } }
      ],
      grammar: [
        { point: "A 离 B + 远 / 近", explain: "Nêu khoảng cách giữa hai nơi. 离 đứng trước nơi dùng làm mốc.", examples: [{ zh: "酒店离机场很远。", py: "Jiǔdiàn lí jīchǎng hěn yuǎn.", vi: "Khách sạn cách sân bay khá xa." }, { zh: "这里离火车站近吗？", py: "Zhèlǐ lí huǒchēzhàn jìn ma?", vi: "Ở đây có gần ga tàu không?" }] },
        { point: "坐 + phương tiện + 去 + nơi", explain: "Dùng 坐 khi nói đi bằng phương tiện có chỗ ngồi.", examples: [{ zh: "我们坐公共汽车去机场。", py: "Wǒmen zuò gōnggòng qìchē qù jīchǎng.", vi: "Chúng tôi đi xe buýt đến sân bay." }, { zh: "他坐出租车去火车站。", py: "Tā zuò chūzūchē qù huǒchēzhàn.", vi: "Anh ấy đi taxi đến ga tàu." }] }
      ],
      dialogue: [{ who: "Du khách", zh: "这里离火车站远吗？", py: "Zhèlǐ lí huǒchēzhàn yuǎn ma?", vi: "Ở đây có xa ga tàu không?" }, { who: "Người dân", zh: "不远，可以坐公共汽车去。", py: "Bù yuǎn, kěyǐ zuò gōnggòng qìchē qù.", vi: "Không xa, có thể đi xe buýt." }, { who: "Du khách", zh: "在哪儿买票？", py: "Zài nǎr mǎi piào?", vi: "Mua vé ở đâu?" }, { who: "Người dân", zh: "在车上买。", py: "Zài chē shàng mǎi.", vi: "Mua trên xe." }],
      write: ["旅", "票", "远", "近"]
    },
    {
      id: "hsk2-03", title: "Gọi món trong quán ăn", titleZh: "在饭店点菜",
      goal: "Gọi đồ ăn, đồ uống và nhận xét món ăn quen thuộc.", video: null,
      vocab: [
        { hz: "面条", py: "miàntiáo", vi: "mì sợi", hv: "diện điều", ex: { zh: "我想吃面条。", py: "Wǒ xiǎng chī miàntiáo.", vi: "Tôi muốn ăn mì." } },
        { hz: "鸡蛋", py: "jīdàn", vi: "trứng gà", hv: "kê đản", ex: { zh: "面条里有鸡蛋。", py: "Miàntiáo lǐ yǒu jīdàn.", vi: "Trong mì có trứng gà." } },
        { hz: "鱼", py: "yú", vi: "cá", hv: "ngư", ex: { zh: "这条鱼很好吃。", py: "Zhè tiáo yú hěn hǎochī.", vi: "Con cá này ăn ngon." } },
        { hz: "羊肉", py: "yángròu", vi: "thịt cừu", hv: "dương nhục", ex: { zh: "我不吃羊肉。", py: "Wǒ bù chī yángròu.", vi: "Tôi không ăn thịt cừu." } },
        { hz: "牛奶", py: "niúnǎi", vi: "sữa bò", hv: "ngưu nãi", ex: { zh: "早上我喝牛奶。", py: "Zǎoshang wǒ hē niúnǎi.", vi: "Buổi sáng tôi uống sữa bò." } },
        { hz: "西瓜", py: "xīguā", vi: "dưa hấu", hv: "tây qua", ex: { zh: "我们买一个西瓜吧。", py: "Wǒmen mǎi yī ge xīguā ba.", vi: "Chúng ta mua một quả dưa hấu nhé." } },
        { hz: "咖啡", py: "kāfēi", vi: "cà phê", hv: "già phê", ex: { zh: "这杯咖啡很热。", py: "Zhè bēi kāfēi hěn rè.", vi: "Cốc cà phê này nóng." } },
        { hz: "好吃", py: "hǎochī", vi: "ngon (đồ ăn)", hv: "hảo ngật", ex: { zh: "这里的面条很好吃。", py: "Zhèlǐ de miàntiáo hěn hǎochī.", vi: "Mì ở đây ngon." } }
      ],
      grammar: [
        { point: "想 + động từ", explain: "Diễn đạt mong muốn; khi gọi món, 想要 hoặc 要 cũng thường dùng.", examples: [{ zh: "我想喝咖啡。", py: "Wǒ xiǎng hē kāfēi.", vi: "Tôi muốn uống cà phê." }, { zh: "你想吃什么？", py: "Nǐ xiǎng chī shénme?", vi: "Bạn muốn ăn gì?" }] },
        { point: "再 + động từ", explain: "再 chỉ hành động sẽ làm thêm hoặc làm lại, chẳng hạn gọi thêm món.", examples: [{ zh: "我再买一个西瓜。", py: "Wǒ zài mǎi yī ge xīguā.", vi: "Tôi mua thêm một quả dưa hấu." }, { zh: "请再给我一杯水。", py: "Qǐng zài gěi wǒ yī bēi shuǐ.", vi: "Cho tôi thêm một cốc nước." }] }
      ],
      dialogue: [{ who: "Nhân viên", zh: "您想吃什么？", py: "Nín xiǎng chī shénme?", vi: "Anh/chị muốn ăn gì?" }, { who: "Khách", zh: "我要鸡蛋面条。", py: "Wǒ yào jīdàn miàntiáo.", vi: "Tôi lấy mì trứng." }, { who: "Nhân viên", zh: "喝牛奶吗？", py: "Hē niúnǎi ma?", vi: "Anh/chị uống sữa bò không?" }, { who: "Khách", zh: "不，我想喝咖啡。", py: "Bù, wǒ xiǎng hē kāfēi.", vi: "Không, tôi muốn uống cà phê." }],
      write: ["面", "鸡", "鱼", "羊"]
    },
    {
      id: "hsk2-04", title: "Sức khỏe và nghỉ ngơi", titleZh: "身体和运动",
      goal: "Nói về sức khỏe, việc dùng thuốc và thói quen vận động.", video: null,
      vocab: [
        { hz: "身体", py: "shēntǐ", vi: "cơ thể; sức khỏe", hv: "thân thể", ex: { zh: "他的身体很好。", py: "Tā de shēntǐ hěn hǎo.", vi: "Anh ấy có sức khỏe tốt." } },
        { hz: "生病", py: "shēngbìng", vi: "bị ốm", hv: "sinh bệnh", ex: { zh: "她生病了。", py: "Tā shēngbìng le.", vi: "Cô ấy bị ốm rồi." } },
        { hz: "药", py: "yào", vi: "thuốc", hv: "dược", ex: { zh: "我去买药。", py: "Wǒ qù mǎi yào.", vi: "Tôi đi mua thuốc." } },
        { hz: "累", py: "lèi", vi: "mệt", hv: "lụy", ex: { zh: "今天我很累。", py: "Jīntiān wǒ hěn lèi.", vi: "Hôm nay tôi rất mệt." } },
        { hz: "休息", py: "xiūxi", vi: "nghỉ ngơi", hv: "hưu tức", ex: { zh: "你休息一下吧。", py: "Nǐ xiūxi yīxià ba.", vi: "Bạn nghỉ một chút đi." } },
        { hz: "运动", py: "yùndòng", vi: "vận động; thể thao", hv: "vận động", ex: { zh: "我每天都运动。", py: "Wǒ měitiān dōu yùndòng.", vi: "Tôi vận động hằng ngày." } },
        { hz: "跑步", py: "pǎobù", vi: "chạy bộ", hv: "bào bộ", ex: { zh: "爸爸早上去跑步。", py: "Bàba zǎoshang qù pǎobù.", vi: "Bố đi chạy bộ buổi sáng." } },
        { hz: "游泳", py: "yóuyǒng", vi: "bơi", hv: "du vịnh", ex: { zh: "我会游泳。", py: "Wǒ huì yóuyǒng.", vi: "Tôi biết bơi." } }
      ],
      grammar: [
        { point: "因为…，所以…", explain: "Nêu nguyên nhân rồi kết quả. Tiếng Trung có thể dùng cả 因为 và 所以 trong một câu.", examples: [{ zh: "因为他生病了，所以没来。", py: "Yīnwèi tā shēngbìng le, suǒyǐ méi lái.", vi: "Vì bị ốm nên anh ấy không đến." }, { zh: "因为很累，所以我想休息。", py: "Yīnwèi hěn lèi, suǒyǐ wǒ xiǎng xiūxi.", vi: "Vì mệt nên tôi muốn nghỉ." }] },
        { point: "Động từ + 一下", explain: "Chỉ hành động làm trong thời gian ngắn; cũng giúp lời đề nghị nhẹ nhàng hơn.", examples: [{ zh: "请休息一下。", py: "Qǐng xiūxi yīxià.", vi: "Xin nghỉ một chút." }, { zh: "请看一下这个药。", py: "Qǐng kàn yīxià zhège yào.", vi: "Xin xem giúp thuốc này một chút." }] }
      ],
      dialogue: [{ who: "Đồng nghiệp", zh: "你怎么了？", py: "Nǐ zěnme le?", vi: "Bạn sao vậy?" }, { who: "Người học", zh: "我生病了，也很累。", py: "Wǒ shēngbìng le, yě hěn lèi.", vi: "Tôi bị ốm, cũng rất mệt." }, { who: "Đồng nghiệp", zh: "去看医生了吗？", py: "Qù kàn yīshēng le ma?", vi: "Bạn đã đi khám chưa?" }, { who: "Người học", zh: "去了。今天我想在家休息。", py: "Qù le. Jīntiān wǒ xiǎng zài jiā xiūxi.", vi: "Rồi. Hôm nay tôi muốn nghỉ ở nhà." }],
      write: ["身", "病", "药", "泳"]
    },
    {
      id: "hsk2-05", title: "Ngày đầu đi làm", titleZh: "第一天上班",
      goal: "Nói giờ đi làm, giới thiệu đồng nghiệp và đề nghị giúp đỡ.", video: null,
      vocab: [
        { hz: "公司", py: "gōngsī", vi: "công ty", hv: "công ty", ex: { zh: "这家公司很大。", py: "Zhè jiā gōngsī hěn dà.", vi: "Công ty này rất lớn." } },
        { hz: "上班", py: "shàngbān", vi: "đi làm", hv: "thượng ban", ex: { zh: "我八点上班。", py: "Wǒ bā diǎn shàngbān.", vi: "Tôi đi làm lúc tám giờ." } },
        { hz: "事情", py: "shìqing", vi: "việc; sự việc", hv: "sự tình", ex: { zh: "今天的事情很多。", py: "Jīntiān de shìqing hěn duō.", vi: "Hôm nay có nhiều việc." } },
        { hz: "忙", py: "máng", vi: "bận", hv: "mang", ex: { zh: "你现在忙吗？", py: "Nǐ xiànzài máng ma?", vi: "Bây giờ bạn có bận không?" } },
        { hz: "准备", py: "zhǔnbèi", vi: "chuẩn bị; định", hv: "chuẩn bị", ex: { zh: "我准备去公司。", py: "Wǒ zhǔnbèi qù gōngsī.", vi: "Tôi định đến công ty." } },
        { hz: "开始", py: "kāishǐ", vi: "bắt đầu", hv: "khai thủy", ex: { zh: "我们开始工作吧。", py: "Wǒmen kāishǐ gōngzuò ba.", vi: "Chúng ta bắt đầu làm việc nhé." } },
        { hz: "帮助", py: "bāngzhù", vi: "giúp đỡ", hv: "bang trợ", ex: { zh: "谢谢你的帮助。", py: "Xièxie nǐ de bāngzhù.", vi: "Cảm ơn sự giúp đỡ của bạn." } },
        { hz: "介绍", py: "jièshào", vi: "giới thiệu", hv: "giới thiệu", ex: { zh: "我介绍一下，这是小王。", py: "Wǒ jièshào yīxià, zhè shì Xiǎo Wáng.", vi: "Tôi xin giới thiệu, đây là Tiểu Vương." } }
      ],
      grammar: [
        { point: "准备 + động từ", explain: "Nêu dự định làm một việc; 准备 cũng có nghĩa chuẩn bị khi đi với danh từ.", examples: [{ zh: "我准备明天上班。", py: "Wǒ zhǔnbèi míngtiān shàngbān.", vi: "Tôi định ngày mai đi làm." }, { zh: "你准备做什么？", py: "Nǐ zhǔnbèi zuò shénme?", vi: "Bạn định làm gì?" }] },
        { point: "可以 + động từ + 吗？", explain: "Hỏi xin phép hoặc đề nghị một việc một cách lịch sự.", examples: [{ zh: "我可以帮助你吗？", py: "Wǒ kěyǐ bāngzhù nǐ ma?", vi: "Tôi có thể giúp bạn không?" }, { zh: "现在可以开始吗？", py: "Xiànzài kěyǐ kāishǐ ma?", vi: "Bây giờ có thể bắt đầu không?" }] }
      ],
      dialogue: [{ who: "Nhân viên mới", zh: "明天几点上班？", py: "Míngtiān jǐ diǎn shàngbān?", vi: "Ngày mai mấy giờ đi làm?" }, { who: "Đồng nghiệp", zh: "八点。你准备好了吗？", py: "Bā diǎn. Nǐ zhǔnbèi hǎo le ma?", vi: "Tám giờ. Bạn chuẩn bị xong chưa?" }, { who: "Nhân viên mới", zh: "准备好了。我想认识大家。", py: "Zhǔnbèi hǎo le. Wǒ xiǎng rènshi dàjiā.", vi: "Xong rồi. Tôi muốn làm quen với mọi người." }, { who: "Đồng nghiệp", zh: "好，我来介绍一下。", py: "Hǎo, wǒ lái jièshào yīxià.", vi: "Được, để tôi giới thiệu." }],
      write: ["公", "班", "忙", "始"]
    },
    {
      id: "hsk2-06", title: "Sinh hoạt trong nhà", titleZh: "在家里",
      goal: "Giới thiệu người thân, mô tả phòng và nói những việc trong nhà.", video: null,
      vocab: [
        { hz: "房间", py: "fángjiān", vi: "căn phòng", hv: "phòng gian", ex: { zh: "这个房间很大。", py: "Zhège fángjiān hěn dà.", vi: "Căn phòng này rộng." } },
        { hz: "门", py: "mén", vi: "cửa", hv: "môn", ex: { zh: "他在门外。", py: "Tā zài mén wài.", vi: "Anh ấy ở ngoài cửa." } },
        { hz: "丈夫", py: "zhàngfu", vi: "chồng", hv: "trượng phu", ex: { zh: "我丈夫在公司工作。", py: "Wǒ zhàngfu zài gōngsī gōngzuò.", vi: "Chồng tôi làm việc ở công ty." } },
        { hz: "妻子", py: "qīzi", vi: "vợ", hv: "thê tử", ex: { zh: "他妻子会说汉语。", py: "Tā qīzi huì shuō Hànyǔ.", vi: "Vợ anh ấy biết nói tiếng Trung." } },
        { hz: "孩子", py: "háizi", vi: "đứa trẻ; con", hv: "hài tử", ex: { zh: "孩子在房间里。", py: "Háizi zài fángjiān lǐ.", vi: "Đứa trẻ ở trong phòng." } },
        { hz: "洗", py: "xǐ", vi: "rửa; giặt", hv: "tẩy", ex: { zh: "我正在洗衣服。", py: "Wǒ zhèngzài xǐ yīfu.", vi: "Tôi đang giặt quần áo." } },
        { hz: "找", py: "zhǎo", vi: "tìm", hv: "trảo", ex: { zh: "你在找什么？", py: "Nǐ zài zhǎo shénme?", vi: "Bạn đang tìm gì?" } },
        { hz: "送", py: "sòng", vi: "đưa; tặng", hv: "tống", ex: { zh: "我送孩子去学校。", py: "Wǒ sòng háizi qù xuéxiào.", vi: "Tôi đưa con đến trường." } }
      ],
      grammar: [
        { point: "在 + nơi + động từ", explain: "Đặt nơi diễn ra hành động trước động từ.", examples: [{ zh: "孩子在房间里看书。", py: "Háizi zài fángjiān lǐ kàn shū.", vi: "Con đang đọc sách trong phòng." }, { zh: "我在家洗衣服。", py: "Wǒ zài jiā xǐ yīfu.", vi: "Tôi giặt quần áo ở nhà." }] },
        { point: "Động từ + 着", explain: "着 diễn tả trạng thái đang được duy trì, như cửa đang mở hoặc người đang ngồi.", examples: [{ zh: "门开着。", py: "Mén kāi zhe.", vi: "Cửa đang mở." }, { zh: "她在房间里坐着。", py: "Tā zài fángjiān lǐ zuò zhe.", vi: "Cô ấy đang ngồi trong phòng." }] }
      ],
      dialogue: [{ who: "Chồng", zh: "孩子在哪儿？", py: "Háizi zài nǎr?", vi: "Con ở đâu?" }, { who: "Vợ", zh: "在房间里看书。你找什么？", py: "Zài fángjiān lǐ kàn shū. Nǐ zhǎo shénme?", vi: "Con đọc sách trong phòng. Anh tìm gì vậy?" }, { who: "Chồng", zh: "我找手机，桌子上没有。", py: "Wǒ zhǎo shǒujī, zhuōzi shàng méiyǒu.", vi: "Anh tìm điện thoại, trên bàn không có." }, { who: "Vợ", zh: "在你的衣服里。", py: "Zài nǐ de yīfu lǐ.", vi: "Ở trong quần áo của anh." }],
      write: ["房", "门", "洗", "送"]
    },
    {
      id: "hsk2-07", title: "Sắp xếp một ngày", titleZh: "一天的时间",
      goal: "Nói thời điểm, thời lượng và phân biệt việc đã làm, đang làm, còn tiếp diễn.", video: null,
      vocab: [
        { hz: "早上", py: "zǎoshang", vi: "buổi sáng", hv: "tảo thượng", ex: { zh: "我早上六点起床。", py: "Wǒ zǎoshang liù diǎn qǐchuáng.", vi: "Tôi dậy lúc sáu giờ sáng." } },
        { hz: "晚上", py: "wǎnshang", vi: "buổi tối", hv: "vãn thượng", ex: { zh: "晚上我在家看书。", py: "Wǎnshang wǒ zài jiā kàn shū.", vi: "Buổi tối tôi đọc sách ở nhà." } },
        { hz: "小时", py: "xiǎoshí", vi: "giờ (thời lượng)", hv: "tiểu thời", ex: { zh: "我每天学习两个小时。", py: "Wǒ měitiān xuéxí liǎng ge xiǎoshí.", vi: "Mỗi ngày tôi học hai giờ." } },
        { hz: "时间", py: "shíjiān", vi: "thời gian", hv: "thời gian", ex: { zh: "你今天有时间吗？", py: "Nǐ jīntiān yǒu shíjiān ma?", vi: "Hôm nay bạn có thời gian không?" } },
        { hz: "已经", py: "yǐjīng", vi: "đã", hv: "dĩ kinh", ex: { zh: "我已经到家了。", py: "Wǒ yǐjīng dào jiā le.", vi: "Tôi đã về đến nhà rồi." } },
        { hz: "正在", py: "zhèngzài", vi: "đang", hv: "chính tại", ex: { zh: "他正在工作。", py: "Tā zhèngzài gōngzuò.", vi: "Anh ấy đang làm việc." } },
        { hz: "就", py: "jiù", vi: "đã; ngay; thì", hv: "tựu", ex: { zh: "我六点就起床了。", py: "Wǒ liù diǎn jiù qǐchuáng le.", vi: "Mới sáu giờ tôi đã dậy rồi." } },
        { hz: "还", py: "hái", vi: "vẫn; còn", hv: "hoàn", ex: { zh: "他还在公司。", py: "Tā hái zài gōngsī.", vi: "Anh ấy vẫn ở công ty." } }
      ],
      grammar: [
        { point: "已经…了", explain: "Nhấn mạnh một việc đã xảy ra hoặc trạng thái đã thay đổi tính đến hiện tại.", examples: [{ zh: "她已经回家了。", py: "Tā yǐjīng huí jiā le.", vi: "Cô ấy đã về nhà rồi." }, { zh: "已经八点了。", py: "Yǐjīng bā diǎn le.", vi: "Đã tám giờ rồi." }] },
        { point: "正在 + động từ；还在 + động từ", explain: "正在 nhấn mạnh hành động đang diễn ra; 还在 nhấn mạnh hành động vẫn tiếp tục.", examples: [{ zh: "我正在吃饭。", py: "Wǒ zhèngzài chī fàn.", vi: "Tôi đang ăn cơm." }, { zh: "他还在看电视。", py: "Tā hái zài kàn diànshì.", vi: "Anh ấy vẫn đang xem tivi." }] }
      ],
      dialogue: [{ who: "Bạn A", zh: "你已经到家了吗？", py: "Nǐ yǐjīng dào jiā le ma?", vi: "Bạn đã về đến nhà chưa?" }, { who: "Bạn B", zh: "没有，我还在公司。", py: "Méiyǒu, wǒ hái zài gōngsī.", vi: "Chưa, tôi vẫn ở công ty." }, { who: "Bạn A", zh: "晚上有时间吗？", py: "Wǎnshang yǒu shíjiān ma?", vi: "Tối bạn có thời gian không?" }, { who: "Bạn B", zh: "有，我七点就能到家。", py: "Yǒu, wǒ qī diǎn jiù néng dào jiā.", vi: "Có, bảy giờ là tôi có thể về đến nhà." }],
      write: ["早", "晚", "时", "已"]
    },
    {
      id: "hsk2-08", title: "Học tiếng Trung cùng bạn", titleZh: "一起学习",
      goal: "Hỏi điều chưa hiểu, nêu cảm nhận và rủ bạn ôn bài.", video: null,
      vocab: [
        { hz: "考试", py: "kǎoshì", vi: "thi; kỳ thi", hv: "khảo thí", ex: { zh: "明天有考试。", py: "Míngtiān yǒu kǎoshì.", vi: "Ngày mai có kỳ thi." } },
        { hz: "问题", py: "wèntí", vi: "câu hỏi; vấn đề", hv: "vấn đề", ex: { zh: "我有一个问题。", py: "Wǒ yǒu yī ge wèntí.", vi: "Tôi có một câu hỏi." } },
        { hz: "懂", py: "dǒng", vi: "hiểu", hv: "đổng", ex: { zh: "你听懂了吗？", py: "Nǐ tīng dǒng le ma?", vi: "Bạn nghe hiểu chưa?" } },
        { hz: "知道", py: "zhīdào", vi: "biết", hv: "tri đạo", ex: { zh: "我不知道他在哪儿。", py: "Wǒ bù zhīdào tā zài nǎr.", vi: "Tôi không biết anh ấy ở đâu." } },
        { hz: "觉得", py: "juéde", vi: "cảm thấy; thấy rằng", hv: "giác đắc", ex: { zh: "我觉得汉语很有意思。", py: "Wǒ juéde Hànyǔ hěn yǒu yìsi.", vi: "Tôi thấy tiếng Trung rất thú vị." } },
        { hz: "希望", py: "xīwàng", vi: "hy vọng; mong", hv: "hy vọng", ex: { zh: "我希望明年去中国。", py: "Wǒ xīwàng míngnián qù Zhōngguó.", vi: "Tôi mong năm sau đến Trung Quốc." } },
        { hz: "一起", py: "yīqǐ", vi: "cùng nhau", hv: "nhất khởi", ex: { zh: "我们一起学习吧。", py: "Wǒmen yīqǐ xuéxí ba.", vi: "Chúng ta cùng học nhé." } },
        { hz: "为什么", py: "wèishénme", vi: "tại sao", hv: "vị thập ma", ex: { zh: "你为什么学汉语？", py: "Nǐ wèishénme xué Hànyǔ?", vi: "Tại sao bạn học tiếng Trung?" } }
      ],
      grammar: [
        { point: "Động từ + 懂", explain: "懂 làm bổ ngữ kết quả cho 听 hoặc 看, cho biết đã hiểu nội dung. Phủ định kết quả bằng 没.", examples: [{ zh: "我听懂了。", py: "Wǒ tīng dǒng le.", vi: "Tôi nghe hiểu rồi." }, { zh: "这个问题我没看懂。", py: "Zhège wèntí wǒ méi kàn dǒng.", vi: "Câu hỏi này tôi đọc chưa hiểu." }] },
        { point: "觉得 + mệnh đề", explain: "Dùng 觉得 để nêu ý kiến hoặc cảm nhận cá nhân.", examples: [{ zh: "我觉得这个问题很难。", py: "Wǒ juéde zhège wèntí hěn nán.", vi: "Tôi thấy câu hỏi này khó." }, { zh: "你觉得这本书怎么样？", py: "Nǐ juéde zhè běn shū zěnmeyàng?", vi: "Bạn thấy quyển sách này thế nào?" }] }
      ],
      dialogue: [{ who: "Bạn A", zh: "你听懂了吗？", py: "Nǐ tīng dǒng le ma?", vi: "Bạn nghe hiểu chưa?" }, { who: "Bạn B", zh: "没有。我觉得这个问题很难。", py: "Méiyǒu. Wǒ juéde zhège wèntí hěn nán.", vi: "Chưa. Tôi thấy câu hỏi này khó." }, { who: "Bạn A", zh: "我们晚上一起学习吧。", py: "Wǒmen wǎnshang yīqǐ xuéxí ba.", vi: "Tối chúng ta cùng học nhé." }, { who: "Bạn B", zh: "好，明天就要考试了。", py: "Hǎo, míngtiān jiù yào kǎoshì le.", vi: "Được, ngày mai đã thi rồi." }],
      write: ["考", "试", "懂", "望"]
    },
    {
      id: "hsk2-09", title: "Vui chơi cuối tuần", titleZh: "一起玩",
      goal: "Rủ bạn tham gia hoạt động giải trí, nói sở thích và tâm trạng.", video: null,
      vocab: [
        { hz: "唱歌", py: "chànggē", vi: "hát", hv: "xướng ca", ex: { zh: "她喜欢唱歌。", py: "Tā xǐhuan chànggē.", vi: "Cô ấy thích hát." } },
        { hz: "跳舞", py: "tiàowǔ", vi: "nhảy; khiêu vũ", hv: "khiêu vũ", ex: { zh: "妈妈会跳舞。", py: "Māma huì tiàowǔ.", vi: "Mẹ biết khiêu vũ." } },
        { hz: "踢足球", py: "tī zúqiú", vi: "đá bóng", hv: "thích túc cầu", ex: { zh: "我们下午去踢足球。", py: "Wǒmen xiàwǔ qù tī zúqiú.", vi: "Chiều chúng tôi đi đá bóng." } },
        { hz: "打篮球", py: "dǎ lánqiú", vi: "chơi bóng rổ", hv: "đả lam cầu", ex: { zh: "哥哥在打篮球。", py: "Gēge zài dǎ lánqiú.", vi: "Anh trai đang chơi bóng rổ." } },
        { hz: "玩", py: "wán", vi: "chơi", hv: "ngoạn", ex: { zh: "你想去哪儿玩？", py: "Nǐ xiǎng qù nǎr wán?", vi: "Bạn muốn đi đâu chơi?" } },
        { hz: "快乐", py: "kuàilè", vi: "vui vẻ; hạnh phúc", hv: "khoái lạc", ex: { zh: "祝你生日快乐！", py: "Zhù nǐ shēngrì kuàilè!", vi: "Chúc bạn sinh nhật vui vẻ!" } },
        { hz: "笑", py: "xiào", vi: "cười", hv: "tiếu", ex: { zh: "孩子们都笑了。", py: "Háizimen dōu xiào le.", vi: "Bọn trẻ đều bật cười." } },
        { hz: "晴", py: "qíng", vi: "quang đãng; nắng ráo", hv: "tình", ex: { zh: "今天是晴天。", py: "Jīntiān shì qíngtiān.", vi: "Hôm nay trời nắng ráo." } }
      ],
      grammar: [
        { point: "Động từ + 得 + mức độ", explain: "得 nối động từ với lời đánh giá cách làm. Với động từ có tân ngữ như 唱歌, có thể lặp động từ trước 得.", examples: [{ zh: "她唱歌唱得很好。", py: "Tā chànggē chàng de hěn hǎo.", vi: "Cô ấy hát rất hay." }, { zh: "他跑得很快。", py: "Tā pǎo de hěn kuài.", vi: "Anh ấy chạy rất nhanh." }] },
        { point: "…吧", explain: "吧 ở cuối câu làm lời rủ hoặc đề nghị nhẹ nhàng hơn.", examples: [{ zh: "我们一起去玩吧。", py: "Wǒmen yīqǐ qù wán ba.", vi: "Chúng ta cùng đi chơi nhé." }, { zh: "下午去打篮球吧。", py: "Xiàwǔ qù dǎ lánqiú ba.", vi: "Chiều đi chơi bóng rổ nhé." }] }
      ],
      dialogue: [{ who: "Bạn A", zh: "今天天气很好，去踢足球吧。", py: "Jīntiān tiānqì hěn hǎo, qù tī zúqiú ba.", vi: "Hôm nay trời đẹp, đi đá bóng nhé." }, { who: "Bạn B", zh: "好。小王也去吗？", py: "Hǎo. Xiǎo Wáng yě qù ma?", vi: "Được. Tiểu Vương cũng đi chứ?" }, { who: "Bạn A", zh: "他今天去跳舞，不去了。", py: "Tā jīntiān qù tiàowǔ, bù qù le.", vi: "Hôm nay cậu ấy đi nhảy, không đi cùng đâu." }, { who: "Bạn B", zh: "那我们两点去吧。", py: "Nà wǒmen liǎng diǎn qù ba.", vi: "Vậy hai giờ chúng ta đi nhé." }],
      write: ["唱", "歌", "笑", "晴"]
    },
    {
      id: "hsk2-10", title: "So sánh và lựa chọn", titleZh: "比较和选择",
      goal: "So sánh đồ vật, chiều cao và tốc độ để đưa ra lựa chọn đơn giản.", video: null,
      vocab: [
        { hz: "比", py: "bǐ", vi: "hơn (so sánh)", hv: "tỉ", ex: { zh: "哥哥比我高。", py: "Gēge bǐ wǒ gāo.", vi: "Anh trai cao hơn tôi." } },
        { hz: "最", py: "zuì", vi: "nhất", hv: "tối", ex: { zh: "我最喜欢这件。", py: "Wǒ zuì xǐhuan zhè jiàn.", vi: "Tôi thích bộ này nhất." } },
        { hz: "非常", py: "fēicháng", vi: "rất; vô cùng", hv: "phi thường", ex: { zh: "这个房间非常好。", py: "Zhège fángjiān fēicháng hǎo.", vi: "Căn phòng này rất tốt." } },
        { hz: "快", py: "kuài", vi: "nhanh", hv: "khoái", ex: { zh: "他走得很快。", py: "Tā zǒu de hěn kuài.", vi: "Anh ấy đi rất nhanh." } },
        { hz: "慢", py: "màn", vi: "chậm", hv: "mạn", ex: { zh: "请说慢一点儿。", py: "Qǐng shuō màn yīdiǎnr.", vi: "Xin nói chậm hơn một chút." } },
        { hz: "高", py: "gāo", vi: "cao", hv: "cao", ex: { zh: "那个人很高。", py: "Nà ge rén hěn gāo.", vi: "Người kia rất cao." } },
        { hz: "长", py: "cháng", vi: "dài", hv: "trường", ex: { zh: "这件衣服太长了。", py: "Zhè jiàn yīfu tài cháng le.", vi: "Bộ quần áo này dài quá." } },
        { hz: "新", py: "xīn", vi: "mới", hv: "tân", ex: { zh: "这是我的新手机。", py: "Zhè shì wǒ de xīn shǒujī.", vi: "Đây là điện thoại mới của tôi." } }
      ],
      grammar: [
        { point: "A 比 B + tính từ", explain: "So sánh A hơn B ở một đặc điểm. Không thêm 很 ngay trước tính từ trong mẫu cơ bản này.", examples: [{ zh: "这件比那件长。", py: "Zhè jiàn bǐ nà jiàn cháng.", vi: "Bộ này dài hơn bộ kia." }, { zh: "坐飞机比坐火车快。", py: "Zuò fēijī bǐ zuò huǒchē kuài.", vi: "Đi máy bay nhanh hơn đi tàu hỏa." }] },
        { point: "最 + tính từ / động từ tâm lý", explain: "最 chỉ mức cao nhất trong một nhóm hoặc điều được thích nhất.", examples: [{ zh: "这件最便宜。", py: "Zhè jiàn zuì piányi.", vi: "Bộ này rẻ nhất." }, { zh: "我最喜欢游泳。", py: "Wǒ zuì xǐhuan yóuyǒng.", vi: "Tôi thích bơi nhất." }] }
      ],
      dialogue: [{ who: "Khách", zh: "这两个手机，哪个新？", py: "Zhè liǎng ge shǒujī, nǎ ge xīn?", vi: "Trong hai chiếc điện thoại này, chiếc nào mới?" }, { who: "Người bán", zh: "这个新，也比那个贵。", py: "Zhège xīn, yě bǐ nàge guì.", vi: "Chiếc này mới, cũng đắt hơn chiếc kia." }, { who: "Khách", zh: "那个多少钱？", py: "Nàge duōshao qián?", vi: "Chiếc kia bao nhiêu tiền?" }, { who: "Người bán", zh: "五百块，是这里最便宜的。", py: "Wǔbǎi kuài, shì zhèlǐ zuì piányi de.", vi: "Năm trăm tệ, là chiếc rẻ nhất ở đây." }],
      write: ["比", "快", "长", "新"]
    }
  ]
});
