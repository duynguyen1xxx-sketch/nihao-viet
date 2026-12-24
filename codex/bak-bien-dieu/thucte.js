(window.ZH = window.ZH || { levels: [] }).levels.push({
  id: "thucte", order: 2.7, title: "Tiếng Trung thực tế – Đi làm & buôn bán", color: "#B8860B",
  desc: "Sau HSK1: giao tiếp ở nhà máy, nhập hàng, đi lại và sinh hoạt tại Trung Quốc.",
  lessons: [
    {
      id: "thucte-01", title: "Làm công nhân: ca kíp, tăng ca và lương", titleZh: "工厂上班",
      goal: "Hỏi lịch ca, giờ tăng ca, lương cơ bản và ngày nhận lương; tập nói với tổ trưởng.", video: null,
      vocab: [
        { hz: "工厂", py: "gōngchǎng", vi: "nhà máy", hv: "công xưởng", ex: { zh: "我在这家工厂上班。", py: "Wǒ zài zhè jiā gōngchǎng shàngbān.", vi: "Tôi làm ở nhà máy này." } },
        { hz: "工人", py: "gōngrén", vi: "công nhân", hv: "công nhân", ex: { zh: "我是越南工人。", py: "Wǒ shì Yuènán gōngrén.", vi: "Tôi là công nhân Việt Nam." } },
        { hz: "白班", py: "báibān", vi: "ca ngày", hv: "bạch ban", ex: { zh: "我今天上白班。", py: "Wǒ jīntiān shàng báibān.", vi: "Hôm nay tôi làm ca ngày." } },
        { hz: "夜班", py: "yèbān", vi: "ca đêm", hv: "dạ ban", ex: { zh: "夜班几点开始？", py: "Yèbān jǐ diǎn kāishǐ?", vi: "Ca đêm bắt đầu lúc mấy giờ?" } },
        { hz: "倒班", py: "dǎobān", vi: "đổi ca luân phiên", hv: "đảo ban", ex: { zh: "我们每周倒班。", py: "Wǒmen měi zhōu dǎobān.", vi: "Chúng tôi đổi ca mỗi tuần." } },
        { hz: "加班", py: "jiābān", vi: "tăng ca", hv: "gia ban", ex: { zh: "今天要加班吗？", py: "Jīntiān yào jiābān ma?", vi: "Hôm nay có phải tăng ca không?" } },
        { hz: "下班", py: "xiàbān", vi: "tan ca", hv: "hạ ban", ex: { zh: "我六点下班。", py: "Wǒ liù diǎn xiàbān.", vi: "Tôi tan ca lúc sáu giờ." } },
        { hz: "打卡", py: "dǎkǎ", vi: "chấm công", hv: "đả tạp", ex: { zh: "下班也要打卡。", py: "Xiàbān yě yào dǎkǎ.", vi: "Tan ca cũng phải chấm công." } },
        { hz: "工时", py: "gōngshí", vi: "giờ công", hv: "công thời", ex: { zh: "请帮我查一下工时。", py: "Qǐng bāng wǒ chá yíxià gōngshí.", vi: "Nhờ anh kiểm tra giờ công giúp tôi." } },
        { hz: "底薪", py: "dǐxīn", vi: "lương cơ bản", hv: "để tân", ex: { zh: "底薪是多少？", py: "Dǐxīn shì duōshao?", vi: "Lương cơ bản là bao nhiêu?" } },
        { hz: "加班费", py: "jiābānfèi", vi: "tiền tăng ca", hv: "gia ban phí", ex: { zh: "加班费怎么算？", py: "Jiābānfèi zěnme suàn?", vi: "Tiền tăng ca tính thế nào?" } },
        { hz: "发薪", py: "fāxīn", vi: "trả lương", hv: "phát tân", ex: { zh: "每个月几号发薪？", py: "Měi ge yuè jǐ hào fāxīn?", vi: "Hằng tháng trả lương ngày mấy?" } }
      ],
      grammar: [
        { point: "从……到……", explain: "Nêu khoảng thời gian: từ… đến…; đặt trước hành động hoặc sau tên ca làm.", examples: [
          { zh: "白班从早上八点到下午五点。", py: "Báibān cóng zǎoshang bā diǎn dào xiàwǔ wǔ diǎn.", vi: "Ca ngày từ tám giờ sáng đến năm giờ chiều." },
          { zh: "我从六点到八点加班。", py: "Wǒ cóng liù diǎn dào bā diǎn jiābān.", vi: "Tôi tăng ca từ sáu đến tám giờ." }
        ] },
        { point: "每 + khoảng thời gian + 都……", explain: "Nói việc lặp lại mỗi ngày, mỗi tuần hoặc mỗi tháng; 都 nhấn mạnh lần nào cũng vậy.", examples: [
          { zh: "我每天都打卡。", py: "Wǒ měi tiān dōu dǎkǎ.", vi: "Ngày nào tôi cũng chấm công." },
          { zh: "我们每个月都查工时。", py: "Wǒmen měi ge yuè dōu chá gōngshí.", vi: "Tháng nào chúng tôi cũng kiểm tra giờ công." }
        ] }
      ],
      dialogue: [
        { who: "Minh (công nhân Việt Nam)", zh: "组长，我明天上白班还是夜班？", py: "Zǔzhǎng, wǒ míngtiān shàng báibān háishi yèbān?", vi: "Tổ trưởng ơi, mai tôi làm ca ngày hay ca đêm?" },
        { who: "Tổ trưởng", zh: "白班，早上八点开始，下周倒班。", py: "Báibān, zǎoshang bā diǎn kāishǐ, xià zhōu dǎobān.", vi: "Ca ngày, bắt đầu tám giờ sáng, tuần sau đổi ca." },
        { who: "Minh", zh: "明天要加班吗？", py: "Míngtiān yào jiābān ma?", vi: "Mai có phải tăng ca không?" },
        { who: "Tổ trưởng", zh: "要加班两个小时，你可以吗？", py: "Yào jiābān liǎng ge xiǎoshí, nǐ kěyǐ ma?", vi: "Cần tăng ca hai tiếng, anh có làm được không?" },
        { who: "Minh", zh: "可以，加班费怎么算？", py: "Kěyǐ, jiābānfèi zěnme suàn?", vi: "Được, tiền tăng ca tính thế nào?" },
        { who: "Tổ trưởng", zh: "我请同事给你看表，上面有底薪和加班费。", py: "Wǒ qǐng tóngshì gěi nǐ kàn biǎo, shàngmian yǒu dǐxīn hé jiābānfèi.", vi: "Tôi nhờ đồng nghiệp đưa bảng cho anh xem, trên đó có lương cơ bản và tiền tăng ca." },
        { who: "Minh", zh: "谢谢，每个月几号发薪？", py: "Xièxie, měi ge yuè jǐ hào fāxīn?", vi: "Cảm ơn, hằng tháng trả lương ngày mấy?" },
        { who: "Tổ trưởng", zh: "我们厂每月十号发薪，下班别忘了打卡。", py: "Wǒmen chǎng měi yuè shí hào fāxīn, xiàbān bié wàng le dǎkǎ.", vi: "Nhà máy mình trả lương ngày mười hằng tháng, tan ca nhớ chấm công nhé." }
      ],
      write: ["工", "厂", "班", "夜", "薪"]
    },
    {
      id: "thucte-02", title: "An toàn lao động và báo hỏng máy", titleZh: "机器出故障了",
      goal: "Nhận biết lời nhắc an toàn, báo hiện tượng bất thường và gọi người sửa máy.", video: null,
      vocab: [
        { hz: "机器", py: "jīqì", vi: "máy móc", hv: "cơ khí", ex: { zh: "这台机器有问题。", py: "Zhè tái jīqì yǒu wèntí.", vi: "Máy này có vấn đề." } },
        { hz: "停机", py: "tíngjī", vi: "dừng máy", hv: "đình cơ", ex: { zh: "请先停机。", py: "Qǐng xiān tíngjī.", vi: "Hãy dừng máy trước." } },
        { hz: "急停", py: "jítíng", vi: "dừng khẩn cấp", hv: "cấp đình", ex: { zh: "急停按钮在哪儿？", py: "Jítíng ànniǔ zài nǎr?", vi: "Nút dừng khẩn cấp ở đâu?" } },
        { hz: "开关", py: "kāiguān", vi: "công tắc", hv: "khai quan", ex: { zh: "不要碰这个开关。", py: "Bú yào pèng zhè ge kāiguān.", vi: "Đừng chạm vào công tắc này." } },
        { hz: "断电", py: "duàndiàn", vi: "ngắt điện", hv: "đoạn điện", ex: { zh: "请维修人员来断电。", py: "Qǐng wéixiū rényuán lái duàndiàn.", vi: "Hãy gọi nhân viên bảo trì đến ngắt điện." } },
        { hz: "故障", py: "gùzhàng", vi: "sự cố, hỏng hóc", hv: "cố chướng", ex: { zh: "机器出故障了。", py: "Jīqì chū gùzhàng le.", vi: "Máy bị hỏng rồi." } },
        { hz: "维修", py: "wéixiū", vi: "sửa chữa, bảo trì", hv: "duy tu", ex: { zh: "谁负责维修？", py: "Shéi fùzé wéixiū?", vi: "Ai phụ trách sửa chữa?" } },
        { hz: "漏电", py: "lòudiàn", vi: "rò điện", hv: "lậu điện", ex: { zh: "这台机器可能漏电。", py: "Zhè tái jīqì kěnéng lòudiàn.", vi: "Máy này có thể bị rò điện." } },
        { hz: "冒烟", py: "màoyān", vi: "bốc khói", hv: "mạo yên", ex: { zh: "机器冒烟了！", py: "Jīqì màoyān le!", vi: "Máy bốc khói rồi!" } },
        { hz: "安全帽", py: "ānquánmào", vi: "mũ bảo hộ", hv: "an toàn mạo", ex: { zh: "这里要戴安全帽。", py: "Zhèlǐ yào dài ānquánmào.", vi: "Ở đây phải đội mũ bảo hộ." } },
        { hz: "手套", py: "shǒutào", vi: "găng tay", hv: "thủ sáo", ex: { zh: "这项工作要戴什么手套？", py: "Zhè xiàng gōngzuò yào dài shénme shǒutào?", vi: "Công việc này cần đeo loại găng tay nào?" } },
        { hz: "受伤", py: "shòushāng", vi: "bị thương", hv: "thụ thương", ex: { zh: "有人受伤吗？", py: "Yǒu rén shòushāng ma?", vi: "Có ai bị thương không?" } }
      ],
      grammar: [
        { point: "别 / 不要 + động từ", explain: "Nhắc ai đừng làm việc gì; dùng câu ngắn, rõ khi cần cảnh báo.", examples: [
          { zh: "别碰机器！", py: "Bié pèng jīqì!", vi: "Đừng chạm vào máy!" },
          { zh: "不要开这个开关。", py: "Bú yào kāi zhè ge kāiguān.", vi: "Đừng bật công tắc này." }
        ] },
        { point: "……了: tình trạng mới xuất hiện", explain: "Đặt 了 cuối câu để báo một thay đổi vừa nhận thấy, như máy bốc khói hoặc có người bị thương.", examples: [
          { zh: "机器冒烟了。", py: "Jīqì màoyān le.", vi: "Máy bốc khói rồi." },
          { zh: "他受伤了。", py: "Tā shòushāng le.", vi: "Anh ấy bị thương rồi." }
        ] }
      ],
      dialogue: [
        { who: "Hùng (công nhân Việt Nam)", zh: "组长，这台机器冒烟了！", py: "Zǔzhǎng, zhè tái jīqì màoyān le!", vi: "Tổ trưởng ơi, máy này bốc khói rồi!" },
        { who: "Tổ trưởng", zh: "先离远一点，别碰机器！", py: "Xiān lí yuǎn yìdiǎn, bié pèng jīqì!", vi: "Trước hết tránh xa ra một chút, đừng chạm vào máy!" },
        { who: "Hùng", zh: "已经停机了，可能漏电。", py: "Yǐjīng tíngjī le, kěnéng lòudiàn.", vi: "Máy đã dừng rồi, có thể bị rò điện." },
        { who: "Tổ trưởng", zh: "我叫维修人员来，有人受伤吗？", py: "Wǒ jiào wéixiū rényuán lái, yǒu rén shòushāng ma?", vi: "Tôi gọi nhân viên bảo trì đến, có ai bị thương không?" },
        { who: "Hùng", zh: "没有，我们都离开机器了。", py: "Méiyǒu, wǒmen dōu líkāi jīqì le.", vi: "Không, chúng tôi đều đã tránh khỏi máy." },
        { who: "Nhân viên bảo trì", zh: "请大家离远一点，我来检查。", py: "Qǐng dàjiā lí yuǎn yìdiǎn, wǒ lái jiǎnchá.", vi: "Mọi người tránh xa ra một chút, để tôi kiểm tra." },
        { who: "Hùng", zh: "什么时候能用？", py: "Shénme shíhou néng yòng?", vi: "Khi nào dùng lại được?" },
        { who: "Nhân viên bảo trì", zh: "现在还不能用，修好后我告诉你。", py: "Xiànzài hái bù néng yòng, xiū hǎo hòu wǒ gàosu nǐ.", vi: "Giờ chưa dùng được, sửa xong tôi sẽ báo anh." }
      ],
      write: ["机", "停", "电", "帽", "伤"]
    },
    {
      id: "thucte-03", title: "Nhập hàng Taobao/1688: hỏi hàng và lấy mẫu", titleZh: "网上找货",
      goal: "Nhắn người bán trên Taobao/1688 để hỏi hàng có sẵn, mẫu, cỡ và số lượng; 1688 đọc từng số là yī liù bā bā.", video: null,
      vocab: [
        { hz: "淘宝", py: "Táobǎo", vi: "Taobao", hv: "đào bảo", ex: { zh: "我在淘宝上看到了这款衣服。", py: "Wǒ zài Táobǎo shang kàn dào le zhè kuǎn yīfu.", vi: "Tôi thấy mẫu áo này trên Taobao." } },
        { hz: "阿里巴巴", py: "Ālǐbābā", vi: "Alibaba", hv: "a lý ba ba", ex: { zh: "这是阿里巴巴的网站吗？", py: "Zhè shì Ālǐbābā de wǎngzhàn ma?", vi: "Đây là trang web của Alibaba phải không?" } },
        { hz: "现货", py: "xiànhuò", vi: "hàng có sẵn", hv: "hiện hóa", ex: { zh: "这款有现货吗？", py: "Zhè kuǎn yǒu xiànhuò ma?", vi: "Mẫu này có hàng sẵn không?" } },
        { hz: "缺货", py: "quēhuò", vi: "thiếu hàng, hết hàng", hv: "khuyết hóa", ex: { zh: "黑色的缺货了。", py: "Hēisè de quēhuò le.", vi: "Màu đen hết hàng rồi." } },
        { hz: "样品", py: "yàngpǐn", vi: "hàng mẫu", hv: "dạng phẩm", ex: { zh: "可以先买一件样品吗？", py: "Kěyǐ xiān mǎi yí jiàn yàngpǐn ma?", vi: "Tôi mua một sản phẩm mẫu trước được không?" } },
        { hz: "款式", py: "kuǎnshì", vi: "kiểu dáng, mẫu mã", hv: "khoản thức", ex: { zh: "还有别的款式吗？", py: "Hái yǒu bié de kuǎnshì ma?", vi: "Còn kiểu khác không?" } },
        { hz: "尺码", py: "chǐmǎ", vi: "kích cỡ", hv: "xích mã", ex: { zh: "请发一下尺码表。", py: "Qǐng fā yíxià chǐmǎbiǎo.", vi: "Vui lòng gửi bảng kích cỡ." } },
        { hz: "数量", py: "shùliàng", vi: "số lượng", hv: "số lượng", ex: { zh: "数量是五十件。", py: "Shùliàng shì wǔshí jiàn.", vi: "Số lượng là năm mươi chiếc." } },
        { hz: "批发", py: "pīfā", vi: "bán buôn, bán sỉ", hv: "phê phát", ex: { zh: "你们做批发吗？", py: "Nǐmen zuò pīfā ma?", vi: "Bên bạn có bán sỉ không?" } },
        { hz: "混批", py: "hùnpī", vi: "lấy sỉ gộp nhiều mẫu", hv: "hỗn phê", ex: { zh: "不同款式可以混批吗？", py: "Bùtóng kuǎnshì kěyǐ hùnpī ma?", vi: "Các mẫu khác nhau có gộp để lấy sỉ được không?" } },
        { hz: "色差", py: "sèchā", vi: "chênh lệch màu", hv: "sắc sai", ex: { zh: "实物和照片有色差吗？", py: "Shíwù hé zhàopiàn yǒu sèchā ma?", vi: "Hàng thật có lệch màu so với ảnh không?" } },
        { hz: "补货", py: "bǔhuò", vi: "bổ sung hàng", hv: "bổ hóa", ex: { zh: "什么时候补货？", py: "Shénme shíhou bǔhuò?", vi: "Bao giờ có hàng bổ sung?" } }
      ],
      grammar: [
        { point: "有 + danh từ + 吗？", explain: "Hỏi có hàng, có cỡ hoặc có mẫu hay không; trả lời bằng 有 hoặc 没有.", examples: [
          { zh: "这款有现货吗？", py: "Zhè kuǎn yǒu xiànhuò ma?", vi: "Mẫu này có hàng sẵn không?" },
          { zh: "有大一点的尺码吗？", py: "Yǒu dà yìdiǎn de chǐmǎ ma?", vi: "Có cỡ lớn hơn một chút không?" }
        ] },
        { point: "先……再……", explain: "Nói thứ tự dự định: làm việc đầu tiên trước, rồi mới làm việc tiếp theo.", examples: [
          { zh: "我先看样品，再买五十件。", py: "Wǒ xiān kàn yàngpǐn, zài mǎi wǔshí jiàn.", vi: "Tôi xem mẫu trước rồi mua năm mươi chiếc." },
          { zh: "先选款式，再看尺码。", py: "Xiān xuǎn kuǎnshì, zài kàn chǐmǎ.", vi: "Chọn kiểu trước rồi xem kích cỡ." }
        ] }
      ],
      dialogue: [
        { who: "Lan (người bán hàng Việt Nam)", zh: "你好，我在一六八八上看到了这款，有现货吗？", py: "Nǐ hǎo, wǒ zài yī liù bā bā shang kàn dào le zhè kuǎn, yǒu xiànhuò ma?", vi: "Chào bạn, tôi thấy mẫu này trên 1688, có hàng sẵn không?" },
        { who: "Người bán", zh: "白色有，黑色缺货，您要多少件？", py: "Báisè yǒu, hēisè quēhuò, nín yào duōshao jiàn?", vi: "Màu trắng có, màu đen hết hàng, chị lấy bao nhiêu chiếc?" },
        { who: "Lan", zh: "我在越南卖衣服，想先买两件样品。", py: "Wǒ zài Yuènán mài yīfu, xiǎng xiān mǎi liǎng jiàn yàngpǐn.", vi: "Tôi bán quần áo ở Việt Nam, muốn mua hai chiếc mẫu trước." },
        { who: "Người bán", zh: "可以，请看尺码表。", py: "Kěyǐ, qǐng kàn chǐmǎbiǎo.", vi: "Được, chị xem bảng kích cỡ nhé." },
        { who: "Lan", zh: "以后买五十件，不同款式可以混批吗？", py: "Yǐhòu mǎi wǔshí jiàn, bùtóng kuǎnshì kěyǐ hùnpī ma?", vi: "Sau này lấy năm mươi chiếc thì có được gộp nhiều mẫu không?" },
        { who: "Người bán", zh: "可以，每款至少十件。", py: "Kěyǐ, měi kuǎn zhìshǎo shí jiàn.", vi: "Được, mỗi mẫu ít nhất mười chiếc." },
        { who: "Lan", zh: "黑色什么时候补货？", py: "Hēisè shénme shíhou bǔhuò?", vi: "Màu đen bao giờ có thêm hàng?" },
        { who: "Người bán", zh: "还不知道，有货了我告诉您。", py: "Hái bù zhīdào, yǒu huò le wǒ gàosu nín.", vi: "Chưa biết ạ, có hàng tôi sẽ báo chị." }
      ],
      write: ["货", "样", "品", "码", "批"]
    },
    {
      id: "thucte-04", title: "Mặc cả và chốt đơn với xưởng", titleZh: "和厂家谈价格",
      goal: "Hỏi giá theo số lượng, thương lượng phí gửi hàng và ghi rõ tiền cọc, tiền còn lại trước khi chốt đơn.", video: null,
      vocab: [
        { hz: "厂家", py: "chǎngjiā", vi: "nhà sản xuất, xưởng", hv: "xưởng gia", ex: { zh: "你们是厂家吗？", py: "Nǐmen shì chǎngjiā ma?", vi: "Bên bạn là xưởng sản xuất phải không?" } },
        { hz: "老板", py: "lǎobǎn", vi: "chủ cửa hàng, ông chủ", hv: "lão bản", ex: { zh: "老板，可以便宜一点吗？", py: "Lǎobǎn, kěyǐ piányi yìdiǎn ma?", vi: "Chủ shop ơi, bớt chút được không?" } },
        { hz: "还价", py: "huánjià", vi: "trả giá, mặc cả", hv: "hoàn giá", ex: { zh: "这个价格还能还价吗？", py: "Zhè ge jiàgé hái néng huánjià ma?", vi: "Giá này còn thương lượng được không?" } },
        { hz: "总价", py: "zǒngjià", vi: "tổng giá", hv: "tổng giá", ex: { zh: "请写一下总价。", py: "Qǐng xiě yíxià zǒngjià.", vi: "Vui lòng ghi tổng giá." } },
        { hz: "包邮", py: "bāoyóu", vi: "bao phí gửi hàng", hv: "bao bưu", ex: { zh: "寄到广州包邮吗？", py: "Jì dào Guǎngzhōu bāoyóu ma?", vi: "Gửi đến Quảng Châu có bao phí không?" } },
        { hz: "下单", py: "xiàdān", vi: "đặt đơn", hv: "hạ đơn", ex: { zh: "我今天下单。", py: "Wǒ jīntiān xiàdān.", vi: "Hôm nay tôi đặt đơn." } },
        { hz: "订单", py: "dìngdān", vi: "đơn hàng", hv: "đính đơn", ex: { zh: "请先发订单给我。", py: "Qǐng xiān fā dìngdān gěi wǒ.", vi: "Vui lòng gửi đơn hàng cho tôi trước." } },
        { hz: "定金", py: "dìngjīn", vi: "tiền đặt cọc", hv: "định kim", ex: { zh: "定金是多少？", py: "Dìngjīn shì duōshao?", vi: "Tiền đặt cọc là bao nhiêu?" } },
        { hz: "尾款", py: "wěikuǎn", vi: "tiền còn lại phải trả", hv: "vĩ khoản", ex: { zh: "尾款什么时候付？", py: "Wěikuǎn shénme shíhou fù?", vi: "Khi nào trả phần tiền còn lại?" } },
        { hz: "收据", py: "shōujù", vi: "biên nhận", hv: "thu cứ", ex: { zh: "请给我收据。", py: "Qǐng gěi wǒ shōujù.", vi: "Vui lòng đưa tôi biên nhận." } },
        { hz: "退货", py: "tuìhuò", vi: "trả hàng", hv: "thoái hóa", ex: { zh: "有质量问题可以退货吗？", py: "Yǒu zhìliàng wèntí kěyǐ tuìhuò ma?", vi: "Hàng có lỗi chất lượng thì trả lại được không?" } },
        { hz: "换货", py: "huànhuò", vi: "đổi hàng", hv: "hoán hóa", ex: { zh: "尺码不对可以换货吗？", py: "Chǐmǎ bú duì kěyǐ huànhuò ma?", vi: "Sai cỡ thì đổi hàng được không?" } }
      ],
      grammar: [
        { point: "tính từ + 一点", explain: "Diễn tả mức độ một chút; 便宜一点 là cách xin giảm giá nhẹ nhàng, tự nhiên.", examples: [
          { zh: "可以便宜一点吗？", py: "Kěyǐ piányi yìdiǎn ma?", vi: "Bớt một chút được không?" },
          { zh: "我想要大一点的。", py: "Wǒ xiǎng yào dà yìdiǎn de.", vi: "Tôi muốn loại lớn hơn một chút." }
        ] },
        { point: "如果……，就……", explain: "Nếu… thì…: đặt điều kiện rõ ràng trước khi đồng ý mua; có thể dùng câu ngắn trong thương lượng.", examples: [
          { zh: "如果包邮，我就下单。", py: "Rúguǒ bāoyóu, wǒ jiù xiàdān.", vi: "Nếu bao phí gửi hàng thì tôi đặt đơn." },
          { zh: "如果样品合适，我就买一百件。", py: "Rúguǒ yàngpǐn héshì, wǒ jiù mǎi yìbǎi jiàn.", vi: "Nếu mẫu phù hợp thì tôi mua một trăm chiếc." }
        ] }
      ],
      dialogue: [
        { who: "Lan (người mua Việt Nam)", zh: "老板，我要一百件，每件二十元可以吗？", py: "Lǎobǎn, wǒ yào yìbǎi jiàn, měi jiàn èrshí yuán kěyǐ ma?", vi: "Chủ xưởng ơi, tôi lấy một trăm chiếc, hai mươi tệ một chiếc được không?" },
        { who: "Chủ xưởng", zh: "可以，总价两千元。", py: "Kěyǐ, zǒngjià liǎngqiān yuán.", vi: "Được, tổng giá hai nghìn tệ." },
        { who: "Lan", zh: "寄到广州包邮吗？", py: "Jì dào Guǎngzhōu bāoyóu ma?", vi: "Gửi đến Quảng Châu có bao phí không?" },
        { who: "Chủ xưởng", zh: "可以包邮，先付五百元定金。", py: "Kěyǐ bāoyóu, xiān fù wǔbǎi yuán dìngjīn.", vi: "Có thể bao phí, chị đặt cọc trước năm trăm tệ." },
        { who: "Lan", zh: "尾款是一千五百元，什么时候付？", py: "Wěikuǎn shì yìqiān wǔbǎi yuán, shénme shíhou fù?", vi: "Còn lại một nghìn năm trăm tệ, trả lúc nào?" },
        { who: "Chủ xưởng", zh: "发货前付，有质量问题可以退货。", py: "Fāhuò qián fù, yǒu zhìliàng wèntí kěyǐ tuìhuò.", vi: "Trả trước khi gửi hàng, có lỗi chất lượng thì có thể trả hàng." },
        { who: "Lan", zh: "请写清楚退货条件和运费，再发订单给我。", py: "Qǐng xiě qīngchu tuìhuò tiáojiàn hé yùnfèi, zài fā dìngdān gěi wǒ.", vi: "Vui lòng ghi rõ điều kiện trả hàng và phí vận chuyển rồi gửi đơn cho tôi." },
        { who: "Chủ xưởng", zh: "好，您看完再付款，我会给您收据。", py: "Hǎo, nín kàn wán zài fùkuǎn, wǒ huì gěi nín shōujù.", vi: "Được, chị xem xong rồi thanh toán, tôi sẽ gửi biên nhận." }
      ],
      write: ["单", "价", "定", "款", "退"]
    },
    {
      id: "thucte-05", title: "Gửi hàng và theo dõi vận chuyển", titleZh: "寄货和查物流",
      goal: "Hỏi ngày gửi hàng, xin mã vận đơn, tra tình trạng và báo kiện hàng bị hỏng.", video: null,
      vocab: [
        { hz: "发货", py: "fāhuò", vi: "gửi hàng đi", hv: "phát hóa", ex: { zh: "今天能发货吗？", py: "Jīntiān néng fāhuò ma?", vi: "Hôm nay gửi hàng được không?" } },
        { hz: "收货", py: "shōuhuò", vi: "nhận hàng", hv: "thu hóa", ex: { zh: "我下午在家收货。", py: "Wǒ xiàwǔ zài jiā shōuhuò.", vi: "Chiều tôi ở nhà nhận hàng." } },
        { hz: "快递", py: "kuàidì", vi: "chuyển phát nhanh", hv: "khoái đệ", ex: { zh: "你们发什么快递？", py: "Nǐmen fā shénme kuàidì?", vi: "Bên bạn gửi qua hãng chuyển phát nào?" } },
        { hz: "物流", py: "wùliú", vi: "vận chuyển; thông tin vận chuyển", hv: "vật lưu", ex: { zh: "请帮我查一下物流。", py: "Qǐng bāng wǒ chá yíxià wùliú.", vi: "Nhờ bạn tra tình trạng vận chuyển giúp tôi." } },
        { hz: "包裹", py: "bāoguǒ", vi: "bưu kiện, kiện hàng", hv: "bao khỏa", ex: { zh: "我有两个包裹。", py: "Wǒ yǒu liǎng ge bāoguǒ.", vi: "Tôi có hai kiện hàng." } },
        { hz: "纸箱", py: "zhǐxiāng", vi: "thùng giấy", hv: "chỉ tương", ex: { zh: "请用大一点的纸箱。", py: "Qǐng yòng dà yìdiǎn de zhǐxiāng.", vi: "Vui lòng dùng thùng giấy lớn hơn một chút." } },
        { hz: "打包", py: "dǎbāo", vi: "đóng gói", hv: "đả bao", ex: { zh: "请分开打包。", py: "Qǐng fēnkāi dǎbāo.", vi: "Vui lòng đóng gói riêng." } },
        { hz: "运单号", py: "yùndānhào", vi: "mã vận đơn", hv: "vận đơn hiệu", ex: { zh: "请发运单号给我。", py: "Qǐng fā yùndānhào gěi wǒ.", vi: "Vui lòng gửi mã vận đơn cho tôi." } },
        { hz: "查询", py: "cháxún", vi: "tra cứu", hv: "tra tuân", ex: { zh: "在哪里查询？", py: "Zài nǎlǐ cháxún?", vi: "Tra cứu ở đâu?" } },
        { hz: "签收", py: "qiānshōu", vi: "ký nhận", hv: "thiêm thu", ex: { zh: "谁签收了包裹？", py: "Shéi qiānshōu le bāoguǒ?", vi: "Ai đã ký nhận kiện hàng?" } },
        { hz: "破损", py: "pòsǔn", vi: "rách, hư hỏng", hv: "phá tổn", ex: { zh: "纸箱有破损。", py: "Zhǐxiāng yǒu pòsǔn.", vi: "Thùng giấy bị rách hỏng." } },
        { hz: "到货", py: "dàohuò", vi: "hàng đến nơi", hv: "đáo hóa", ex: { zh: "大概几天到货？", py: "Dàgài jǐ tiān dàohuò?", vi: "Khoảng mấy ngày thì hàng đến?" } }
      ],
      grammar: [
        { point: "已经……了 / 还没……", explain: "已经……了 là đã làm rồi; 还没…… là vẫn chưa làm. Sau 还没 không thêm 了 để chỉ việc đã hoàn thành.", examples: [
          { zh: "我们已经发货了。", py: "Wǒmen yǐjīng fāhuò le.", vi: "Chúng tôi đã gửi hàng rồi." },
          { zh: "我还没收到包裹。", py: "Wǒ hái méi shōu dào bāoguǒ.", vi: "Tôi vẫn chưa nhận được kiện hàng." }
        ] },
        { point: "请帮我 + động từ + 一下", explain: "Nhờ ai giúp một việc một cách lịch sự; 一下 làm lời nhờ nhẹ nhàng hơn.", examples: [
          { zh: "请帮我查一下运单号。", py: "Qǐng bāng wǒ chá yíxià yùndānhào.", vi: "Nhờ bạn kiểm tra mã vận đơn giúp tôi." },
          { zh: "请帮我看一下这个纸箱。", py: "Qǐng bāng wǒ kàn yíxià zhè ge zhǐxiāng.", vi: "Nhờ bạn xem thùng giấy này giúp tôi." }
        ] }
      ],
      dialogue: [
        { who: "Lan (người mua Việt Nam)", zh: "你好，我的订单发货了吗？", py: "Nǐ hǎo, wǒ de dìngdān fāhuò le ma?", vi: "Chào bạn, đơn của tôi gửi đi chưa?" },
        { who: "Người bán", zh: "昨天发货了，一共两个包裹。", py: "Zuótiān fāhuò le, yígòng liǎng ge bāoguǒ.", vi: "Đã gửi hôm qua, tổng cộng hai kiện." },
        { who: "Lan", zh: "请发两个运单号给我。", py: "Qǐng fā liǎng ge yùndānhào gěi wǒ.", vi: "Vui lòng gửi tôi cả hai mã vận đơn." },
        { who: "Người bán", zh: "发给您了，可以在订单里查物流。", py: "Fā gěi nín le, kěyǐ zài dìngdān lǐ chá wùliú.", vi: "Tôi gửi rồi, chị có thể xem vận chuyển trong đơn hàng." },
        { who: "Lan (khi hàng đến)", zh: "收到一个包裹了，但是纸箱有破损。", py: "Shōu dào yí ge bāoguǒ le, dànshì zhǐxiāng yǒu pòsǔn.", vi: "Tôi nhận được một kiện rồi, nhưng thùng bị rách hỏng." },
        { who: "Người bán", zh: "请拍照片给我，里面的货有问题吗？", py: "Qǐng pāi zhàopiàn gěi wǒ, lǐmian de huò yǒu wèntí ma?", vi: "Chị chụp ảnh gửi tôi nhé, hàng bên trong có vấn đề không?" },
        { who: "Lan", zh: "货没问题，另一个包裹还没到。", py: "Huò méi wèntí, lìng yí ge bāoguǒ hái méi dào.", vi: "Hàng không sao, kiện còn lại vẫn chưa đến." },
        { who: "Người bán", zh: "我联系快递，查到以后告诉您。", py: "Wǒ liánxì kuàidì, chá dào yǐhòu gàosu nín.", vi: "Tôi liên hệ bên chuyển phát, tra được rồi sẽ báo chị." }
      ],
      write: ["包", "纸", "箱", "运", "签"]
    },
    {
      id: "thucte-06", title: "WeChat Pay, Alipay và đổi tiền ở ngân hàng", titleZh: "扫码付款和换钱",
      goal: "Hỏi cách thanh toán bằng WeChat Pay/Alipay, báo lỗi quét mã và hỏi ngân hàng về đổi tiền.", video: null,
      vocab: [
        { hz: "微信", py: "Wēixìn", vi: "WeChat", hv: "vi tín", ex: { zh: "可以用微信付款吗？", py: "Kěyǐ yòng Wēixìn fùkuǎn ma?", vi: "Có thể thanh toán bằng WeChat không?" } },
        { hz: "支付宝", py: "Zhīfùbǎo", vi: "Alipay", hv: "chi phó bảo", ex: { zh: "我想用支付宝。", py: "Wǒ xiǎng yòng Zhīfùbǎo.", vi: "Tôi muốn dùng Alipay." } },
        { hz: "扫码", py: "sǎomǎ", vi: "quét mã", hv: "tảo mã", ex: { zh: "在这里扫码吗？", py: "Zài zhèlǐ sǎomǎ ma?", vi: "Quét mã ở đây phải không?" } },
        { hz: "收款码", py: "shōukuǎnmǎ", vi: "mã nhận tiền", hv: "thu khoản mã", ex: { zh: "这是您的收款码吗？", py: "Zhè shì nín de shōukuǎnmǎ ma?", vi: "Đây là mã nhận tiền của anh phải không?" } },
        { hz: "支付", py: "zhīfù", vi: "chi trả, thanh toán", hv: "chi phó", ex: { zh: "手机显示支付失败。", py: "Shǒujī xiǎnshì zhīfù shībài.", vi: "Điện thoại báo thanh toán thất bại." } },
        { hz: "银行卡", py: "yínhángkǎ", vi: "thẻ ngân hàng", hv: "ngân hàng tạp", ex: { zh: "可以用这张银行卡吗？", py: "Kěyǐ yòng zhè zhāng yínhángkǎ ma?", vi: "Có thể dùng thẻ ngân hàng này không?" } },
        { hz: "余额", py: "yú'é", vi: "số dư", hv: "dư ngạch", ex: { zh: "我的余额不够。", py: "Wǒ de yú'é bú gòu.", vi: "Số dư của tôi không đủ." } },
        { hz: "转账", py: "zhuǎnzhàng", vi: "chuyển khoản", hv: "chuyển trướng", ex: { zh: "转账前请确认名字。", py: "Zhuǎnzhàng qián qǐng quèrèn míngzi.", vi: "Trước khi chuyển khoản, hãy kiểm tra tên người nhận." } },
        { hz: "人民币", py: "rénmínbì", vi: "nhân dân tệ", hv: "nhân dân tệ", ex: { zh: "我想换人民币。", py: "Wǒ xiǎng huàn rénmínbì.", vi: "Tôi muốn đổi sang nhân dân tệ." } },
        { hz: "越南盾", py: "Yuènándùn", vi: "đồng Việt Nam", hv: "Việt Nam thuẫn", ex: { zh: "这里可以换越南盾吗？", py: "Zhèlǐ kěyǐ huàn Yuènándùn ma?", vi: "Ở đây đổi đồng Việt Nam được không?" } },
        { hz: "汇率", py: "huìlǜ", vi: "tỷ giá", hv: "hối suất", ex: { zh: "今天的汇率是多少？", py: "Jīntiān de huìlǜ shì duōshao?", vi: "Tỷ giá hôm nay là bao nhiêu?" } },
        { hz: "柜台", py: "guìtái", vi: "quầy giao dịch", hv: "quỹ đài", ex: { zh: "请问，换钱的柜台在哪儿？", py: "Qǐngwèn, huàn qián de guìtái zài nǎr?", vi: "Xin hỏi quầy đổi tiền ở đâu?" } }
      ],
      grammar: [
        { point: "用 + công cụ/phương thức + động từ", explain: "Nêu thứ được dùng để làm việc gì, như ứng dụng hoặc thẻ dùng để thanh toán.", examples: [
          { zh: "我用微信付款。", py: "Wǒ yòng Wēixìn fùkuǎn.", vi: "Tôi thanh toán bằng WeChat." },
          { zh: "可以用银行卡支付吗？", py: "Kěyǐ yòng yínhángkǎ zhīfù ma?", vi: "Thanh toán bằng thẻ ngân hàng được không?" }
        ] },
        { point: "能不能 + động từ？", explain: "Hỏi có thực hiện được hay không; dùng để kiểm tra một dịch vụ hoặc đề nghị giúp đỡ.", examples: [
          { zh: "这里能不能换人民币？", py: "Zhèlǐ néng bu néng huàn rénmínbì?", vi: "Ở đây có đổi sang nhân dân tệ được không?" },
          { zh: "您能不能帮我看一下？", py: "Nín néng bu néng bāng wǒ kàn yíxià?", vi: "Anh xem giúp tôi một chút được không?" }
        ] }
      ],
      dialogue: [
        { who: "Hà (du khách Việt Nam)", zh: "可以用微信支付吗？", py: "Kěyǐ yòng Wēixìn zhīfù ma?", vi: "Tôi thanh toán bằng WeChat Pay được không?" },
        { who: "Thu ngân", zh: "可以，支付宝也可以，这是收款码。", py: "Kěyǐ, Zhīfùbǎo yě kěyǐ, zhè shì shōukuǎnmǎ.", vi: "Được, Alipay cũng được, đây là mã nhận tiền." },
        { who: "Hà", zh: "扫码后显示支付失败，可以用现金吗？", py: "Sǎomǎ hòu xiǎnshì zhīfù shībài, kěyǐ yòng xiànjīn ma?", vi: "Quét mã xong thì báo thanh toán thất bại, tôi trả tiền mặt được không?" },
        { who: "Thu ngân", zh: "可以，一共三十元。", py: "Kěyǐ, yígòng sānshí yuán.", vi: "Được, tổng cộng ba mươi tệ." },
        { who: "Hà (sau đó, tại ngân hàng)", zh: "你好，我是越南人，想用越南盾换人民币。", py: "Nǐ hǎo, wǒ shì Yuènán rén, xiǎng yòng Yuènándùn huàn rénmínbì.", vi: "Chào anh, tôi là người Việt Nam, muốn đổi tiền đồng sang nhân dân tệ." },
        { who: "Nhân viên ngân hàng", zh: "我先帮您问一下柜台。", py: "Wǒ xiān bāng nín wèn yíxià guìtái.", vi: "Để tôi hỏi quầy giao dịch giúp chị trước." },
        { who: "Hà", zh: "请帮我问一下汇率，还需要什么证件？", py: "Qǐng bāng wǒ wèn yíxià huìlǜ, hái xūyào shénme zhèngjiàn?", vi: "Nhờ anh hỏi giúp tỷ giá và cần những giấy tờ gì nhé." },
        { who: "Nhân viên ngân hàng", zh: "好的，我问清楚后告诉您。", py: "Hǎo de, wǒ wèn qīngchu hòu gàosu nín.", vi: "Vâng, tôi hỏi rõ rồi sẽ báo chị." }
      ],
      write: ["付", "扫", "码", "币", "汇"]
    },
    {
      id: "thucte-07", title: "Khách sạn: đặt phòng, nhận phòng và báo sự cố", titleZh: "住酒店",
      goal: "Đặt loại phòng phù hợp, hỏi tiền cọc, báo mất nước nóng và làm thủ tục trả phòng.", video: null,
      vocab: [
        { hz: "酒店", py: "jiǔdiàn", vi: "khách sạn", hv: "tửu điếm", ex: { zh: "这家酒店有房间吗？", py: "Zhè jiā jiǔdiàn yǒu fángjiān ma?", vi: "Khách sạn này còn phòng không?" } },
        { hz: "订房", py: "dìngfáng", vi: "đặt phòng", hv: "đính phòng", ex: { zh: "我想订房，住两晚。", py: "Wǒ xiǎng dìngfáng, zhù liǎng wǎn.", vi: "Tôi muốn đặt phòng ở hai đêm." } },
        { hz: "入住", py: "rùzhù", vi: "nhận phòng, vào ở", hv: "nhập trú", ex: { zh: "现在可以入住吗？", py: "Xiànzài kěyǐ rùzhù ma?", vi: "Bây giờ nhận phòng được không?" } },
        { hz: "退房", py: "tuìfáng", vi: "trả phòng", hv: "thoái phòng", ex: { zh: "最晚几点退房？", py: "Zuì wǎn jǐ diǎn tuìfáng?", vi: "Muộn nhất mấy giờ phải trả phòng?" } },
        { hz: "前台", py: "qiántái", vi: "quầy lễ tân", hv: "tiền đài", ex: { zh: "请帮我联系前台。", py: "Qǐng bāng wǒ liánxì qiántái.", vi: "Nhờ anh liên hệ lễ tân giúp tôi." } },
        { hz: "单人间", py: "dānrénjiān", vi: "phòng đơn", hv: "đơn nhân gian", ex: { zh: "单人间一晚多少钱？", py: "Dānrénjiān yì wǎn duōshao qián?", vi: "Phòng đơn một đêm bao nhiêu tiền?" } },
        { hz: "双人间", py: "shuāngrénjiān", vi: "phòng hai người", hv: "song nhân gian", ex: { zh: "双人间有两张床吗？", py: "Shuāngrénjiān yǒu liǎng zhāng chuáng ma?", vi: "Phòng hai người có hai giường không?" } },
        { hz: "押金", py: "yājīn", vi: "tiền cọc bảo đảm", hv: "áp kim", ex: { zh: "押金什么时候退？", py: "Yājīn shénme shíhou tuì?", vi: "Khi nào hoàn tiền cọc?" } },
        { hz: "房卡", py: "fángkǎ", vi: "thẻ phòng", hv: "phòng tạp", ex: { zh: "房卡打不开门。", py: "Fángkǎ dǎ bu kāi mén.", vi: "Thẻ phòng không mở được cửa." } },
        { hz: "热水", py: "rèshuǐ", vi: "nước nóng", hv: "nhiệt thủy", ex: { zh: "房间里没有热水。", py: "Fángjiān lǐ méiyǒu rèshuǐ.", vi: "Trong phòng không có nước nóng." } },
        { hz: "毛巾", py: "máojīn", vi: "khăn mặt, khăn tắm", hv: "mao cân", ex: { zh: "请再给我一条毛巾。", py: "Qǐng zài gěi wǒ yì tiáo máojīn.", vi: "Vui lòng cho tôi thêm một chiếc khăn." } },
        { hz: "换房", py: "huànfáng", vi: "đổi phòng", hv: "hoán phòng", ex: { zh: "这里太吵了，可以换房吗？", py: "Zhèlǐ tài chǎo le, kěyǐ huànfáng ma?", vi: "Ở đây ồn quá, đổi phòng được không?" } }
      ],
      grammar: [
        { point: "想 + động từ", explain: "Nói mong muốn hoặc yêu cầu một cách nhẹ nhàng; dùng khi đặt phòng hoặc xin đổi phòng.", examples: [
          { zh: "我想订一间单人间。", py: "Wǒ xiǎng dìng yì jiān dānrénjiān.", vi: "Tôi muốn đặt một phòng đơn." },
          { zh: "我想换房。", py: "Wǒ xiǎng huànfáng.", vi: "Tôi muốn đổi phòng." }
        ] },
        { point: "太 + tính từ + 了", explain: "Nhấn mạnh mức độ quá cao; khi báo sự cố, nói thêm yêu cầu để người nghe biết cần giúp gì.", examples: [
          { zh: "房间太冷了。", py: "Fángjiān tài lěng le.", vi: "Phòng lạnh quá." },
          { zh: "这里太吵了，我想换房。", py: "Zhèlǐ tài chǎo le, wǒ xiǎng huànfáng.", vi: "Ở đây ồn quá, tôi muốn đổi phòng." }
        ] }
      ],
      dialogue: [
        { who: "Hà (khách Việt Nam, gọi đặt phòng)", zh: "我想订一间单人间，明天入住，住两晚。", py: "Wǒ xiǎng dìng yì jiān dānrénjiān, míngtiān rùzhù, zhù liǎng wǎn.", vi: "Tôi muốn đặt một phòng đơn, nhận phòng ngày mai, ở hai đêm." },
        { who: "Lễ tân", zh: "有房，一晚两百元，请留下您的名字。", py: "Yǒu fáng, yì wǎn liǎngbǎi yuán, qǐng liú xià nín de míngzi.", vi: "Còn phòng, hai trăm tệ một đêm, chị cho tôi xin tên." },
        { who: "Hà (hôm sau, tại lễ tân)", zh: "我姓阮，订了房，这是我的护照，需要押金吗？", py: "Wǒ xìng Ruǎn, dìng le fáng, zhè shì wǒ de hùzhào, xūyào yājīn ma?", vi: "Tôi họ Nguyễn, đã đặt phòng, đây là hộ chiếu của tôi, có cần đặt cọc không?" },
        { who: "Lễ tân", zh: "需要一百元，这是您的房卡。", py: "Xūyào yìbǎi yuán, zhè shì nín de fángkǎ.", vi: "Cần một trăm tệ, đây là thẻ phòng của chị." },
        { who: "Hà (sau khi lên phòng)", zh: "你好，我的房间没有热水，请帮我看一下。", py: "Nǐ hǎo, wǒ de fángjiān méiyǒu rèshuǐ, qǐng bāng wǒ kàn yíxià.", vi: "Chào anh, phòng tôi không có nước nóng, nhờ anh kiểm tra giúp." },
        { who: "Lễ tân", zh: "对不起，我们马上安排人来检查。", py: "Duìbuqǐ, wǒmen mǎshàng ānpái rén lái jiǎnchá.", vi: "Xin lỗi chị, chúng tôi sẽ bố trí người đến kiểm tra ngay." },
        { who: "Hà (ngày trả phòng)", zh: "我要退房，这是房卡，押金怎么退？", py: "Wǒ yào tuìfáng, zhè shì fángkǎ, yājīn zěnme tuì?", vi: "Tôi muốn trả phòng, đây là thẻ phòng, tiền cọc hoàn thế nào?" },
        { who: "Lễ tân", zh: "请稍等，我们先查一下您的账单。", py: "Qǐng shāo děng, wǒmen xiān chá yíxià nín de zhàngdān.", vi: "Chị chờ một chút, chúng tôi kiểm tra hóa đơn của chị trước." }
      ],
      write: ["订", "房", "住", "押", "巾"]
    },
    {
      id: "thucte-08", title: "Đi khám và mua thuốc", titleZh: "看病和买药",
      goal: "Đăng ký khám, nói triệu chứng và tiền sử dị ứng, hỏi dược sĩ cách dùng thuốc theo đơn.", video: null,
      vocab: [
        { hz: "挂号", py: "guàhào", vi: "đăng ký khám", hv: "quải hiệu", ex: { zh: "请问，在哪里挂号？", py: "Qǐngwèn, zài nǎlǐ guàhào?", vi: "Xin hỏi đăng ký khám ở đâu?" } },
        { hz: "门诊", py: "ménzhěn", vi: "khám ngoại trú", hv: "môn chẩn", ex: { zh: "门诊在几楼？", py: "Ménzhěn zài jǐ lóu?", vi: "Khu khám ngoại trú ở tầng mấy?" } },
        { hz: "内科", py: "nèikē", vi: "khoa nội", hv: "nội khoa", ex: { zh: "内科在哪里？", py: "Nèikē zài nǎlǐ?", vi: "Khoa nội ở đâu?" } },
        { hz: "症状", py: "zhèngzhuàng", vi: "triệu chứng", hv: "chứng trạng", ex: { zh: "您有什么症状？", py: "Nín yǒu shénme zhèngzhuàng?", vi: "Anh có triệu chứng gì?" } },
        { hz: "头痛", py: "tóutòng", vi: "đau đầu", hv: "đầu thống", ex: { zh: "我从昨天开始头痛。", py: "Wǒ cóng zuótiān kāishǐ tóutòng.", vi: "Tôi bắt đầu đau đầu từ hôm qua." } },
        { hz: "腹泻", py: "fùxiè", vi: "tiêu chảy", hv: "phúc tả", ex: { zh: "我今天腹泻了三次。", py: "Wǒ jīntiān fùxiè le sān cì.", vi: "Hôm nay tôi bị tiêu chảy ba lần." } },
        { hz: "过敏", py: "guòmǐn", vi: "dị ứng", hv: "quá mẫn", ex: { zh: "我对这种药过敏。", py: "Wǒ duì zhè zhǒng yào guòmǐn.", vi: "Tôi dị ứng với loại thuốc này." } },
        { hz: "药店", py: "yàodiàn", vi: "nhà thuốc", hv: "dược điếm", ex: { zh: "附近有药店吗？", py: "Fùjìn yǒu yàodiàn ma?", vi: "Gần đây có nhà thuốc không?" } },
        { hz: "处方", py: "chǔfāng", vi: "đơn thuốc", hv: "xử phương", ex: { zh: "这是医生开的处方。", py: "Zhè shì yīshēng kāi de chǔfāng.", vi: "Đây là đơn bác sĩ kê." } },
        { hz: "药片", py: "yàopiàn", vi: "viên thuốc nén", hv: "dược phiến", ex: { zh: "这种药片怎么吃？", py: "Zhè zhǒng yàopiàn zěnme chī?", vi: "Loại thuốc viên này uống thế nào?" } },
        { hz: "用量", py: "yòngliàng", vi: "liều dùng", hv: "dụng lượng", ex: { zh: "请写清楚用量。", py: "Qǐng xiě qīngchu yòngliàng.", vi: "Vui lòng ghi rõ liều dùng." } },
        { hz: "饭后", py: "fànhòu", vi: "sau bữa ăn", hv: "phạn hậu", ex: { zh: "这种药是饭后吃吗？", py: "Zhè zhǒng yào shì fànhòu chī ma?", vi: "Thuốc này uống sau ăn phải không?" } }
      ],
      grammar: [
        { point: "从 + thời điểm + 开始……", explain: "Nêu thời điểm bắt đầu triệu chứng để người khám hiểu diễn biến; có thể thay 昨天 bằng 今天早上.", examples: [
          { zh: "我从昨天开始头痛。", py: "Wǒ cóng zuótiān kāishǐ tóutòng.", vi: "Tôi bắt đầu đau đầu từ hôm qua." },
          { zh: "我从今天早上开始腹泻。", py: "Wǒ cóng jīntiān zǎoshang kāishǐ fùxiè.", vi: "Tôi bắt đầu tiêu chảy từ sáng nay." }
        ] },
        { point: "一天几次？一次多少？", explain: "Hỏi số lần mỗi ngày và lượng mỗi lần; với thuốc viên dùng 几片. Đây là mẫu hỏi, không phải chỉ dẫn liều dùng.", examples: [
          { zh: "这种药一天吃几次？", py: "Zhè zhǒng yào yì tiān chī jǐ cì?", vi: "Thuốc này mỗi ngày uống mấy lần?" },
          { zh: "这种药片一次吃几片？", py: "Zhè zhǒng yàopiàn yí cì chī jǐ piàn?", vi: "Thuốc viên này mỗi lần uống mấy viên?" }
        ] }
      ],
      dialogue: [
        { who: "Minh (người Việt Nam, ở quầy hướng dẫn)", zh: "你好，我想挂号，今天一直头痛。", py: "Nǐ hǎo, wǒ xiǎng guàhào, jīntiān yìzhí tóutòng.", vi: "Chào chị, tôi muốn đăng ký khám, hôm nay tôi đau đầu suốt." },
        { who: "Nhân viên hướng dẫn", zh: "请先到这边登记，我帮您问一下。", py: "Qǐng xiān dào zhèbiān dēngjì, wǒ bāng nín wèn yíxià.", vi: "Anh sang đây đăng ký trước, tôi hỏi giúp anh nhé." },
        { who: "Bác sĩ (trong phòng khám)", zh: "头痛多久了，还有别的症状吗？", py: "Tóutòng duō jiǔ le, hái yǒu bié de zhèngzhuàng ma?", vi: "Anh đau đầu bao lâu rồi, còn triệu chứng khác không?" },
        { who: "Minh", zh: "从昨天开始，还发烧，我对一种药过敏。", py: "Cóng zuótiān kāishǐ, hái fāshāo, wǒ duì yì zhǒng yào guòmǐn.", vi: "Từ hôm qua, tôi còn sốt và bị dị ứng với một loại thuốc." },
        { who: "Bác sĩ", zh: "请给我看药名，我先检查一下。", py: "Qǐng gěi wǒ kàn yàomíng, wǒ xiān jiǎnchá yíxià.", vi: "Cho tôi xem tên thuốc, tôi khám trước nhé." },
        { who: "Minh (sau khi khám, ở nhà thuốc)", zh: "这是处方，请问这种药怎么吃？", py: "Zhè shì chǔfāng, qǐngwèn zhè zhǒng yào zěnme chī?", vi: "Đây là đơn thuốc, xin hỏi thuốc này uống thế nào?" },
        { who: "Dược sĩ", zh: "我先看一下处方，再给您写清楚用量。", py: "Wǒ xiān kàn yíxià chǔfāng, zài gěi nín xiě qīngchu yòngliàng.", vi: "Tôi xem đơn trước rồi ghi rõ liều dùng cho anh." },
        { who: "Minh", zh: "谢谢，也请写一下是饭前吃还是饭后吃。", py: "Xièxie, yě qǐng xiě yíxià shì fànqián chī háishi fànhòu chī.", vi: "Cảm ơn, nhờ chị ghi cả uống trước hay sau ăn nhé." }
      ],
      write: ["挂", "诊", "痛", "药", "片"]
    },
    {
      id: "thucte-09", title: "Thuê nhà, tiền điện nước và trao đổi với chủ nhà", titleZh: "租房和水电费",
      goal: "Hỏi tiền thuê, kỳ thuê, cách tính điện nước và báo rò nước cho chủ nhà.", video: null,
      vocab: [
        { hz: "租房", py: "zūfáng", vi: "thuê nhà", hv: "tô phòng", ex: { zh: "我想在工厂附近租房。", py: "Wǒ xiǎng zài gōngchǎng fùjìn zūfáng.", vi: "Tôi muốn thuê nhà gần nhà máy." } },
        { hz: "房租", py: "fángzū", vi: "tiền thuê nhà", hv: "phòng tô", ex: { zh: "房租一个月多少钱？", py: "Fángzū yí ge yuè duōshao qián?", vi: "Tiền thuê nhà mỗi tháng bao nhiêu?" } },
        { hz: "房主", py: "fángzhǔ", vi: "chủ sở hữu nhà", hv: "phòng chủ", ex: { zh: "您是房主吗？", py: "Nín shì fángzhǔ ma?", vi: "Anh là chủ căn nhà phải không?" } },
        { hz: "水费", py: "shuǐfèi", vi: "tiền nước", hv: "thủy phí", ex: { zh: "水费怎么算？", py: "Shuǐfèi zěnme suàn?", vi: "Tiền nước tính thế nào?" } },
        { hz: "电费", py: "diànfèi", vi: "tiền điện", hv: "điện phí", ex: { zh: "电费包括在房租里吗？", py: "Diànfèi bāokuò zài fángzū lǐ ma?", vi: "Tiền điện đã gồm trong tiền thuê chưa?" } },
        { hz: "电表", py: "diànbiǎo", vi: "công tơ điện", hv: "điện biểu", ex: { zh: "我想看一下电表。", py: "Wǒ xiǎng kàn yíxià diànbiǎo.", vi: "Tôi muốn xem công tơ điện." } },
        { hz: "水表", py: "shuǐbiǎo", vi: "đồng hồ nước", hv: "thủy biểu", ex: { zh: "请一起看一下水表。", py: "Qǐng yìqǐ kàn yíxià shuǐbiǎo.", vi: "Mời anh cùng xem đồng hồ nước." } },
        { hz: "漏水", py: "lòushuǐ", vi: "rò nước", hv: "lậu thủy", ex: { zh: "厨房漏水了。", py: "Chúfáng lòushuǐ le.", vi: "Bếp bị rò nước rồi." } },
        { hz: "停水", py: "tíngshuǐ", vi: "mất nước, cúp nước", hv: "đình thủy", ex: { zh: "今天停水了吗？", py: "Jīntiān tíngshuǐ le ma?", vi: "Hôm nay có cúp nước không?" } },
        { hz: "停电", py: "tíngdiàn", vi: "mất điện, cúp điện", hv: "đình điện", ex: { zh: "我们这栋楼停电了。", py: "Wǒmen zhè dòng lóu tíngdiàn le.", vi: "Tòa nhà chúng tôi mất điện rồi." } },
        { hz: "钥匙", py: "yàoshi", vi: "chìa khóa", hv: "thược thi", ex: { zh: "请给我两把钥匙。", py: "Qǐng gěi wǒ liǎng bǎ yàoshi.", vi: "Vui lòng đưa tôi hai chìa khóa." } },
        { hz: "租期", py: "zūqī", vi: "thời hạn thuê", hv: "tô kỳ", ex: { zh: "租期可以是三个月吗？", py: "Zūqī kěyǐ shì sān ge yuè ma?", vi: "Có thể thuê trong ba tháng không?" } }
      ],
      grammar: [
        { point: "包括……吗？", explain: "Hỏi một khoản có được tính gộp hay chưa; 不包括 nghĩa là chưa bao gồm.", examples: [
          { zh: "房租包括水费吗？", py: "Fángzū bāokuò shuǐfèi ma?", vi: "Tiền thuê đã bao gồm tiền nước chưa?" },
          { zh: "房租不包括电费。", py: "Fángzū bù bāokuò diànfèi.", vi: "Tiền thuê chưa gồm tiền điện." }
        ] },
        { point: "可以 + động từ + thời lượng + 吗？", explain: "Hỏi có thể làm việc gì trong bao lâu; thời lượng thường đứng sau động từ.", examples: [
          { zh: "可以租三个月吗？", py: "Kěyǐ zū sān ge yuè ma?", vi: "Thuê ba tháng được không?" },
          { zh: "可以住半年吗？", py: "Kěyǐ zhù bàn nián ma?", vi: "Ở nửa năm được không?" }
        ] }
      ],
      dialogue: [
        { who: "Minh (người thuê Việt Nam)", zh: "我是越南人，在附近上班，可以租三个月吗？", py: "Wǒ shì Yuènán rén, zài fùjìn shàngbān, kěyǐ zū sān ge yuè ma?", vi: "Tôi là người Việt Nam, làm gần đây, thuê ba tháng được không?" },
        { who: "Chủ nhà", zh: "可以，房租每月一千元，押金也是一千元。", py: "Kěyǐ, fángzū měi yuè yìqiān yuán, yājīn yě shì yìqiān yuán.", vi: "Được, tiền thuê mỗi tháng một nghìn tệ, tiền cọc cũng một nghìn tệ." },
        { who: "Minh", zh: "包括水电费吗？押金什么时候退？", py: "Bāokuò shuǐdiànfèi ma? Yājīn shénme shíhou tuì?", vi: "Đã gồm điện nước chưa? Khi nào hoàn cọc?" },
        { who: "Chủ nhà", zh: "不包括，我们一起看水表和电表，退押金的条件写在合同里。", py: "Bù bāokuò, wǒmen yìqǐ kàn shuǐbiǎo hé diànbiǎo, tuì yājīn de tiáojiàn xiě zài hétong lǐ.", vi: "Chưa gồm, mình cùng xem đồng hồ nước và công tơ điện, điều kiện hoàn cọc ghi trong hợp đồng." },
        { who: "Minh", zh: "请把水电单价也写清楚，我先看一下合同。", py: "Qǐng bǎ shuǐdiàn dānjià yě xiě qīngchu, wǒ xiān kàn yíxià hétong.", vi: "Nhờ anh ghi rõ cả đơn giá điện nước, tôi xem hợp đồng trước nhé." },
        { who: "Chủ nhà", zh: "好的，您看完再决定。", py: "Hǎo de, nín kàn wán zài juédìng.", vi: "Được, anh xem xong rồi quyết định." },
        { who: "Minh (sau khi dọn vào)", zh: "房东，厨房漏水了，您能来看看吗？", py: "Fángdōng, chúfáng lòushuǐ le, nín néng lái kànkan ma?", vi: "Anh chủ nhà ơi, bếp bị rò nước, anh đến xem giúp được không?" },
        { who: "Chủ nhà", zh: "可以，请先发照片给我，我联系维修人员。", py: "Kěyǐ, qǐng xiān fā zhàopiàn gěi wǒ, wǒ liánxì wéixiū rényuán.", vi: "Được, anh gửi ảnh cho tôi trước nhé, tôi liên hệ thợ sửa." }
      ],
      write: ["租", "费", "表", "漏", "主"]
    },
    {
      id: "thucte-10", title: "Tàu cao tốc, Didi và cửa khẩu Lào Cai–Hà Khẩu", titleZh: "坐车和问路",
      goal: "Hỏi cửa soát vé tàu cao tốc, xác nhận điểm đón Didi và hỏi đường đến cửa khẩu Hà Khẩu để về Lào Cai.", video: null,
      vocab: [
        { hz: "高铁", py: "gāotiě", vi: "tàu cao tốc", hv: "cao thiết", ex: { zh: "我想坐高铁去昆明。", py: "Wǒ xiǎng zuò gāotiě qù Kūnmíng.", vi: "Tôi muốn đi tàu cao tốc đến Côn Minh." } },
        { hz: "车票", py: "chēpiào", vi: "vé xe, vé tàu", hv: "xa phiếu", ex: { zh: "请帮我看一下车票。", py: "Qǐng bāng wǒ kàn yíxià chēpiào.", vi: "Nhờ anh xem vé giúp tôi." } },
        { hz: "检票口", py: "jiǎnpiàokǒu", vi: "cửa soát vé", hv: "kiểm phiếu khẩu", ex: { zh: "我的检票口在哪儿？", py: "Wǒ de jiǎnpiàokǒu zài nǎr?", vi: "Cửa soát vé của tôi ở đâu?" } },
        { hz: "站台", py: "zhàntái", vi: "sân ga", hv: "trạm đài", ex: { zh: "请问，去哪个站台？", py: "Qǐngwèn, qù nǎ ge zhàntái?", vi: "Xin hỏi đi ra sân ga nào?" } },
        { hz: "滴滴", py: "Dīdī", vi: "Didi, ứng dụng gọi xe", hv: "tích tích", ex: { zh: "我用滴滴叫了车。", py: "Wǒ yòng Dīdī jiào le chē.", vi: "Tôi đã gọi xe bằng Didi." } },
        { hz: "上车", py: "shàngchē", vi: "lên xe", hv: "thượng xa", ex: { zh: "在哪里上车？", py: "Zài nǎlǐ shàngchē?", vi: "Lên xe ở đâu?" } },
        { hz: "下车", py: "xiàchē", vi: "xuống xe", hv: "hạ xa", ex: { zh: "我在这里下车。", py: "Wǒ zài zhèlǐ xiàchē.", vi: "Tôi xuống xe ở đây." } },
        { hz: "路口", py: "lùkǒu", vi: "giao lộ, ngã rẽ", hv: "lộ khẩu", ex: { zh: "我在路口等你。", py: "Wǒ zài lùkǒu děng nǐ.", vi: "Tôi đợi bạn ở ngã đường." } },
        { hz: "直走", py: "zhízǒu", vi: "đi thẳng", hv: "trực tẩu", ex: { zh: "从这里直走吗？", py: "Cóng zhèlǐ zhízǒu ma?", vi: "Từ đây đi thẳng phải không?" } },
        { hz: "口岸", py: "kǒu'àn", vi: "cửa khẩu", hv: "khẩu ngạn", ex: { zh: "请问，口岸怎么走？", py: "Qǐngwèn, kǒu'àn zěnme zǒu?", vi: "Xin hỏi đi đến cửa khẩu thế nào?" } },
        { hz: "老街", py: "Lǎojiē", vi: "Lào Cai (địa danh)", hv: "lão nhai", ex: { zh: "我今天回越南老街。", py: "Wǒ jīntiān huí Yuènán Lǎojiē.", vi: "Hôm nay tôi về Lào Cai, Việt Nam." } },
        { hz: "河口", py: "Hékǒu", vi: "Hà Khẩu (địa danh)", hv: "hà khẩu", ex: { zh: "我要去河口口岸。", py: "Wǒ yào qù Hékǒu kǒu'àn.", vi: "Tôi muốn đến cửa khẩu Hà Khẩu." } }
      ],
      grammar: [
        { point: "去 + nơi đến + 怎么走？", explain: "Hỏi cách đi đến một nơi; thêm 请问 ở đầu để lịch sự. Cũng có thể nói tên nơi rồi thêm 怎么走.", examples: [
          { zh: "请问，去检票口怎么走？", py: "Qǐngwèn, qù jiǎnpiàokǒu zěnme zǒu?", vi: "Xin hỏi đi đến cửa soát vé thế nào?" },
          { zh: "请问，河口口岸怎么走？", py: "Qǐngwèn, Hékǒu kǒu'àn zěnme zǒu?", vi: "Xin hỏi đi đến cửa khẩu Hà Khẩu thế nào?" }
        ] },
        { point: "在 + địa điểm + động từ", explain: "Đặt nơi diễn ra hành động trước động từ; hữu ích khi xác nhận chỗ đợi, lên xe hoặc xuống xe.", examples: [
          { zh: "我在路口等你。", py: "Wǒ zài lùkǒu děng nǐ.", vi: "Tôi đợi bạn ở ngã đường." },
          { zh: "我在酒店门口上车。", py: "Wǒ zài jiǔdiàn ménkǒu shàngchē.", vi: "Tôi lên xe ở cửa khách sạn." }
        ] }
      ],
      dialogue: [
        { who: "Hà (du khách Việt Nam, ở ga tàu cao tốc)", zh: "请帮我看一下车票，检票口在哪儿？", py: "Qǐng bāng wǒ kàn yíxià chēpiào, jiǎnpiàokǒu zài nǎr?", vi: "Nhờ anh xem vé giúp tôi, cửa soát vé ở đâu?" },
        { who: "Nhân viên ga", zh: "请看大屏幕，上面有车次和检票口。", py: "Qǐng kàn dà píngmù, shàngmian yǒu chēcì hé jiǎnpiàokǒu.", vi: "Chị xem màn hình lớn nhé, trên đó có số hiệu tàu và cửa soát vé." },
        { who: "Hà (một chặng khác, tại Hà Khẩu)", zh: "师傅，我用滴滴叫了您的车，在酒店门口等您。", py: "Shīfu, wǒ yòng Dīdī jiào le nín de chē, zài jiǔdiàn ménkǒu děng nín.", vi: "Bác tài ơi, tôi đặt xe bác qua Didi, tôi đợi ở cửa khách sạn." },
        { who: "Tài xế", zh: "好的，上车前请确认车牌号。", py: "Hǎo de, shàngchē qián qǐng quèrèn chēpáihào.", vi: "Vâng, trước khi lên xe chị kiểm tra biển số nhé." },
        { who: "Hà", zh: "我要去河口口岸，今天回越南老街。", py: "Wǒ yào qù Hékǒu kǒu'àn, jīntiān huí Yuènán Lǎojiē.", vi: "Tôi muốn đến cửa khẩu Hà Khẩu, hôm nay về Lào Cai, Việt Nam." },
        { who: "Tài xế", zh: "好的，我送您到附近可以停车的地方。", py: "Hǎo de, wǒ sòng nín dào fùjìn kěyǐ tíngchē de dìfang.", vi: "Vâng, tôi đưa chị đến chỗ được phép dừng xe gần đó." },
        { who: "Hà (sau khi xuống xe)", zh: "请问，去口岸入口是从这里直走吗？", py: "Qǐngwèn, qù kǒu'àn rùkǒu shì cóng zhèlǐ zhízǒu ma?", vi: "Xin hỏi muốn đến lối vào cửa khẩu thì từ đây đi thẳng phải không?" },
        { who: "Nhân viên hướng dẫn", zh: "请先看指示牌，不清楚的话我帮您问。", py: "Qǐng xiān kàn zhǐshìpái, bù qīngchu de huà wǒ bāng nín wèn.", vi: "Chị xem biển chỉ dẫn trước nhé, nếu chưa rõ tôi hỏi giúp chị." }
      ],
      write: ["铁", "票", "站", "路", "岸"]
    }
  ]
});
