/* NiHao Việt – Từ vựng theo chủ đề (Claude soạn, đợt 1)
   Định dạng gọn: từ = 'chữ Hán|pinyin|Hán Việt|nghĩa|câu ví dụ|pinyin câu|nghĩa câu'
                  thoại = 'người nói|câu|pinyin|nghĩa' */
(function () {
  const Z = (window.ZH = window.ZH || { levels: [] });
  let lv = Z.levels.find(l => l.id === 'chude');
  if (!lv) {
    lv = { id: 'chude', order: 2.8, icon: '词', color: '#0E7C86', title: 'Từ vựng theo chủ đề',
      desc: 'Từ vựng đời sống theo từng lĩnh vực: cơ thể, nhà cửa, ăn uống, động vật, nghề nghiệp, công nghệ, thể thao, tiền bạc…', lessons: [] };
    Z.levels.push(lv);
  }
  Z.addTopic = (id, title, titleZh, goal, words, dlg, write) => lv.lessons.push({
    id, title, titleZh, goal, video: null,
    vocab: words.map(w => { const [hz, py, hv, vi, ez, ep, ev] = w.split('|'); return { hz, py, hv, vi, ex: { zh: ez, py: ep, vi: ev } }; }),
    dialogue: dlg.map(d => { const [who, zh, py, vi] = d.split('|'); return { who, zh, py, vi }; }),
    write: [...write]
  });
})();

window.ZH.addTopic('chude-01', 'Cơ thể người', '身体部位', 'Gọi tên các bộ phận cơ thể, nói chỗ nào đau mỏi.', [
  '头|tóu|đầu|đầu|我头有点儿疼。|Wǒ tóu yǒudiǎnr téng.|Tôi hơi đau đầu.',
  '头发|tóufa|đầu phát|tóc|她的头发很长。|Tā de tóufa hěn cháng.|Tóc cô ấy rất dài.',
  '脸|liǎn|kiểm|mặt|你的脸怎么红了？|Nǐ de liǎn zěnme hóng le?|Sao mặt bạn đỏ thế?',
  '牙齿|yáchǐ|nha xỉ|răng|他的牙齿很白。|Tā de yáchǐ hěn bái.|Răng anh ấy rất trắng.',
  '舌头|shétou|thiệt đầu|lưỡi|张开嘴，伸出舌头。|Zhāngkāi zuǐ, shēnchū shétou.|Há miệng ra, thè lưỡi ra.',
  '脖子|bózi|bột tử|cổ|我脖子很酸。|Wǒ bózi hěn suān.|Cổ tôi mỏi lắm.',
  '肩膀|jiānbǎng|kiên bàng|vai|他拍了拍我的肩膀。|Tā pāi le pāi wǒ de jiānbǎng.|Anh ấy vỗ vỗ vai tôi.',
  '手臂|shǒubì|thủ tý|cánh tay|我的手臂受伤了。|Wǒ de shǒubì shòushāng le.|Cánh tay tôi bị thương rồi.',
  '手指|shǒuzhǐ|thủ chỉ|ngón tay|别用手指指别人。|Bié yòng shǒuzhǐ zhǐ biérén.|Đừng lấy ngón tay chỉ vào người khác.',
  '背|bèi|bối|lưng|搬完东西，我背疼。|Bān wán dōngxi, wǒ bèi téng.|Khuân đồ xong, tôi đau lưng.',
  '腰|yāo|yêu|eo; thắt lưng|坐太久，腰不舒服。|Zuò tài jiǔ, yāo bù shūfu.|Ngồi lâu quá, thắt lưng khó chịu.',
  '膝盖|xīgài|tất cái|đầu gối|爬山的时候膝盖疼。|Páshān de shíhou xīgài téng.|Lúc leo núi bị đau đầu gối.',
  '心脏|xīnzàng|tâm tạng|tim|运动对心脏很好。|Yùndòng duì xīnzàng hěn hǎo.|Vận động rất tốt cho tim.',
  '血|xuè|huyết|máu|他去医院验血。|Tā qù yīyuàn yàn xuè.|Anh ấy đến bệnh viện xét nghiệm máu.',
  '骨头|gǔtou|cốt đầu|xương|他摔倒了，骨头没事。|Tā shuāidǎo le, gǔtou méishì.|Anh ấy bị ngã, xương không sao.'
], [
  'Bác sĩ|你哪儿不舒服？|Nǐ nǎr bù shūfu?|Bạn khó chịu ở đâu?',
  'Lâm|我头疼，脖子也很酸。|Wǒ tóu téng, bózi yě hěn suān.|Tôi đau đầu, cổ cũng mỏi lắm.',
  'Bác sĩ|你每天坐多长时间？|Nǐ měitiān zuò duō cháng shíjiān?|Mỗi ngày bạn ngồi bao lâu?',
  'Lâm|十个小时，腰和背都疼。|Shí ge xiǎoshí, yāo hé bèi dōu téng.|Mười tiếng, thắt lưng và lưng đều đau.',
  'Bác sĩ|你应该多运动，多休息。|Nǐ yīnggāi duō yùndòng, duō xiūxi.|Bạn nên vận động nhiều, nghỉ ngơi nhiều.',
  'Lâm|好的，谢谢医生！|Hǎo de, xièxie yīshēng!|Vâng, cảm ơn bác sĩ!'
], '头脸手心');

window.ZH.addTopic('chude-02', 'Khám bệnh & nằm viện', '看病住院', 'Đo nhiệt độ, huyết áp, hỏi chuyện nằm viện, cấp cứu, bảo hiểm.', [
  '医生|yīshēng|y sinh|bác sĩ|我想看医生。|Wǒ xiǎng kàn yīshēng.|Tôi muốn đi khám bác sĩ.',
  '病人|bìngrén|bệnh nhân|người bệnh|病人需要多休息。|Bìngrén xūyào duō xiūxi.|Người bệnh cần nghỉ ngơi nhiều.',
  '体温|tǐwēn|thể ôn|nhiệt độ cơ thể|先量一下体温。|Xiān liáng yíxià tǐwēn.|Đo nhiệt độ trước đã.',
  '血压|xuèyā|huyết áp|huyết áp|我爸爸血压有点儿高。|Wǒ bàba xuèyā yǒudiǎnr gāo.|Huyết áp của bố tôi hơi cao.',
  '住院|zhùyuàn|trú viện|nằm viện|他住院三天了。|Tā zhùyuàn sān tiān le.|Anh ấy nằm viện ba ngày rồi.',
  '出院|chūyuàn|xuất viện|ra viện|她明天可以出院。|Tā míngtiān kěyǐ chūyuàn.|Ngày mai cô ấy được ra viện.',
  '手术|shǒushù|thủ thuật|phẫu thuật|手术很成功。|Shǒushù hěn chénggōng.|Ca phẫu thuật rất thành công.',
  '急诊|jízhěn|cấp chẩn|khoa cấp cứu|晚上只能去急诊。|Wǎnshang zhǐ néng qù jízhěn.|Buổi tối chỉ có thể đến khoa cấp cứu.',
  '救护车|jiùhùchē|cứu hộ xa|xe cứu thương|快叫救护车！|Kuài jiào jiùhùchē!|Gọi xe cứu thương nhanh lên!',
  '牙医|yáyī|nha y|nha sĩ|我牙疼，要去看牙医。|Wǒ yá téng, yào qù kàn yáyī.|Tôi đau răng, phải đi khám nha sĩ.',
  '伤口|shāngkǒu|thương khẩu|vết thương|伤口不能碰水。|Shāngkǒu bù néng pèng shuǐ.|Vết thương không được dính nước.',
  '输液|shūyè|thâu dịch|truyền dịch|医生让我输液。|Yīshēng ràng wǒ shūyè.|Bác sĩ bảo tôi truyền dịch.',
  '保险|bǎoxiǎn|bảo hiểm|bảo hiểm|你有医疗保险吗？|Nǐ yǒu yīliáo bǎoxiǎn ma?|Bạn có bảo hiểm y tế không?',
  '恶心|ěxin|ố tâm|buồn nôn|我有点儿恶心。|Wǒ yǒudiǎnr ěxin.|Tôi hơi buồn nôn.',
  '头晕|tóuyūn|đầu vựng|chóng mặt|我头晕，想躺一会儿。|Wǒ tóuyūn, xiǎng tǎng yíhuìr.|Tôi chóng mặt, muốn nằm một lát.'
], [
  'Bác sĩ|你怎么了？|Nǐ zěnme le?|Bạn bị sao vậy?',
  'Bệnh nhân|我头晕，有点儿恶心。|Wǒ tóuyūn, yǒudiǎnr ěxin.|Tôi chóng mặt, hơi buồn nôn.',
  'Bác sĩ|我先给你量一下体温和血压。|Wǒ xiān gěi nǐ liáng yíxià tǐwēn hé xuèyā.|Tôi đo nhiệt độ và huyết áp cho bạn trước nhé.',
  'Bệnh nhân|需要住院吗？|Xūyào zhùyuàn ma?|Có cần nằm viện không ạ?',
  'Bác sĩ|不用，输两天液就好了。|Búyòng, shū liǎng tiān yè jiù hǎo le.|Không cần, truyền dịch hai ngày là khỏi.',
  'Bệnh nhân|我有保险，可以用吗？|Wǒ yǒu bǎoxiǎn, kěyǐ yòng ma?|Tôi có bảo hiểm, dùng được không ạ?'
], '医病伤院');

window.ZH.addTopic('chude-03', 'Nhà cửa & đồ dùng', '家里的东西', 'Gọi tên các phòng và đồ dùng trong nhà, tả căn hộ.', [
  '卧室|wòshì|ngọa thất|phòng ngủ|我的卧室不大。|Wǒ de wòshì bú dà.|Phòng ngủ của tôi không lớn.',
  '卫生间|wèishēngjiān|vệ sinh gian|nhà vệ sinh|请问，卫生间在哪儿？|Qǐngwèn, wèishēngjiān zài nǎr?|Xin hỏi, nhà vệ sinh ở đâu?',
  '窗户|chuānghu|song hộ|cửa sổ|请把窗户打开。|Qǐng bǎ chuānghu dǎkāi.|Hãy mở cửa sổ ra.',
  '床|chuáng|sàng|giường|这张床很舒服。|Zhè zhāng chuáng hěn shūfu.|Chiếc giường này rất êm.',
  '桌子|zhuōzi|trác tử|cái bàn|书在桌子上。|Shū zài zhuōzi shang.|Sách ở trên bàn.',
  '椅子|yǐzi|ỷ tử|cái ghế|这儿有一把椅子。|Zhèr yǒu yì bǎ yǐzi.|Ở đây có một cái ghế.',
  '柜子|guìzi|quỹ tử|cái tủ|衣服放在柜子里。|Yīfu fàng zài guìzi li.|Quần áo để trong tủ.',
  '被子|bèizi|bị tử|cái chăn|天冷了，要盖厚被子。|Tiān lěng le, yào gài hòu bèizi.|Trời lạnh rồi, phải đắp chăn dày.',
  '枕头|zhěntou|chẩm đầu|cái gối|这个枕头太高了。|Zhège zhěntou tài gāo le.|Cái gối này cao quá.',
  '电视|diànshì|điện thị|tivi|晚上我们一起看电视。|Wǎnshang wǒmen yìqǐ kàn diànshì.|Buổi tối chúng tôi cùng xem tivi.',
  '洗衣机|xǐyījī|tẩy y cơ|máy giặt|洗衣机坏了。|Xǐyījī huài le.|Máy giặt hỏng rồi.',
  '地板|dìbǎn|địa bản|sàn nhà|地板很干净。|Dìbǎn hěn gānjìng.|Sàn nhà rất sạch.',
  '阳台|yángtái|dương đài|ban công|我在阳台上晒衣服。|Wǒ zài yángtái shang shài yīfu.|Tôi phơi quần áo ở ban công.',
  '楼梯|lóutī|lâu thê|cầu thang|电梯坏了，我们走楼梯吧。|Diàntī huài le, wǒmen zǒu lóutī ba.|Thang máy hỏng rồi, mình đi cầu thang bộ nhé.',
  '花园|huāyuán|hoa viên|vườn hoa|我家后面有个小花园。|Wǒ jiā hòumiàn yǒu ge xiǎo huāyuán.|Sau nhà tôi có một khu vườn nhỏ.'
], [
  'Minh|这是你的新家吗？真漂亮！|Zhè shì nǐ de xīn jiā ma? Zhēn piàoliang!|Đây là nhà mới của bạn à? Đẹp quá!',
  'Hoa|谢谢！这是客厅，那边是卧室。|Xièxie! Zhè shì kètīng, nàbiān shì wòshì.|Cảm ơn! Đây là phòng khách, bên kia là phòng ngủ.',
  'Minh|卧室里有什么？|Wòshì li yǒu shénme?|Trong phòng ngủ có gì?',
  'Hoa|有一张床、一个柜子和一张桌子。|Yǒu yì zhāng chuáng, yí ge guìzi hé yì zhāng zhuōzi.|Có một cái giường, một cái tủ và một cái bàn.',
  'Minh|有阳台吗？|Yǒu yángtái ma?|Có ban công không?',
  'Hoa|有，阳台上可以晒衣服。|Yǒu, yángtái shang kěyǐ shài yīfu.|Có, trên ban công phơi quần áo được.'
], '床桌椅窗');

window.ZH.addTopic('chude-04', 'Nhà bếp & nấu ăn', '做饭', 'Dụng cụ bếp, cách nấu (xào, luộc, nướng, hấp) và gia vị.', [
  '锅|guō|oa|nồi; chảo|锅里还有汤。|Guō li hái yǒu tāng.|Trong nồi vẫn còn canh.',
  '勺子|sháozi|chước tử|cái thìa|请给我一把勺子。|Qǐng gěi wǒ yì bǎ sháozi.|Cho tôi một cái thìa.',
  '刀|dāo|đao|con dao|小心，这把刀很快。|Xiǎoxīn, zhè bǎ dāo hěn kuài.|Cẩn thận, con dao này rất sắc.',
  '炒|chǎo|sao|xào|我会炒鸡蛋。|Wǒ huì chǎo jīdàn.|Tôi biết xào trứng.',
  '煮|zhǔ|chử|luộc; nấu|水开了，可以煮面条了。|Shuǐ kāi le, kěyǐ zhǔ miàntiáo le.|Nước sôi rồi, có thể nấu mì được rồi.',
  '烤|kǎo|khảo|nướng|周末我们去烤肉吧。|Zhōumò wǒmen qù kǎo ròu ba.|Cuối tuần mình đi nướng thịt nhé.',
  '蒸|zhēng|chưng|hấp|妈妈蒸了一条鱼。|Māma zhēng le yì tiáo yú.|Mẹ hấp một con cá.',
  '切|qiē|thiết|cắt; thái|请把菜切小一点儿。|Qǐng bǎ cài qiē xiǎo yìdiǎnr.|Hãy thái rau nhỏ một chút.',
  '盐|yán|diêm|muối|汤里放一点儿盐。|Tāng li fàng yìdiǎnr yán.|Cho một chút muối vào canh.',
  '糖|táng|đường|đường|咖啡里不要放糖。|Kāfēi li búyào fàng táng.|Đừng cho đường vào cà phê.',
  '油|yóu|du|dầu ăn|少放点儿油，健康一点儿。|Shǎo fàng diǎnr yóu, jiànkāng yìdiǎnr.|Cho ít dầu thôi, lành mạnh hơn.',
  '酱油|jiàngyóu|tương du|xì dầu|炒饭要放酱油。|Chǎofàn yào fàng jiàngyóu.|Cơm rang phải cho xì dầu.',
  '醋|cù|thố|giấm|吃饺子要蘸醋。|Chī jiǎozi yào zhàn cù.|Ăn sủi cảo phải chấm giấm.',
  '辣|là|lạt|cay|这个菜太辣了！|Zhège cài tài là le!|Món này cay quá!',
  '甜|tián|điềm|ngọt|这个西瓜很甜。|Zhège xīguā hěn tián.|Quả dưa hấu này rất ngọt.'
], [
  'Hoa|今天我们做什么菜？|Jīntiān wǒmen zuò shénme cài?|Hôm nay mình nấu món gì?',
  'Mẹ|蒸鱼，再炒一个青菜。|Zhēng yú, zài chǎo yí ge qīngcài.|Hấp cá, xào thêm một đĩa rau.',
  'Hoa|我来切菜吧。|Wǒ lái qiē cài ba.|Để con thái rau cho.',
  'Mẹ|好，小心刀。|Hǎo, xiǎoxīn dāo.|Được, cẩn thận con dao nhé.',
  'Hoa|要放多少盐？|Yào fàng duōshao yán?|Cho bao nhiêu muối ạ?',
  'Mẹ|一点儿就够了，别太咸。|Yìdiǎnr jiù gòu le, bié tài xián.|Một chút là đủ, đừng mặn quá.'
], '炒煮切油');

window.ZH.addTopic('chude-05', 'Rau, củ & hoa quả', '蔬菜水果', 'Tên các loại rau củ quả quen thuộc, đi chợ mua hoa quả.', [
  '蔬菜|shūcài|sơ thái|rau|多吃蔬菜对身体好。|Duō chī shūcài duì shēntǐ hǎo.|Ăn nhiều rau tốt cho sức khỏe.',
  '水果|shuǐguǒ|thủy quả|hoa quả|你喜欢吃什么水果？|Nǐ xǐhuan chī shénme shuǐguǒ?|Bạn thích ăn hoa quả gì?',
  '香蕉|xiāngjiāo|hương tiêu|chuối|香蕉多少钱一斤？|Xiāngjiāo duōshao qián yì jīn?|Chuối bao nhiêu tiền một cân?',
  '葡萄|pútao|bồ đào|nho|这些葡萄很新鲜。|Zhèxiē pútao hěn xīnxiān.|Chỗ nho này rất tươi.',
  '橙子|chéngzi|tranh tử|quả cam|我每天喝一杯橙子汁。|Wǒ měitiān hē yì bēi chéngzi zhī.|Mỗi ngày tôi uống một cốc nước cam.',
  '草莓|cǎoméi|thảo môi|dâu tây|草莓又红又甜。|Cǎoméi yòu hóng yòu tián.|Dâu tây vừa đỏ vừa ngọt.',
  '芒果|mángguǒ|mang quả|xoài|越南的芒果很好吃。|Yuènán de mángguǒ hěn hǎochī.|Xoài Việt Nam rất ngon.',
  '荔枝|lìzhī|lệ chi|quả vải|夏天是吃荔枝的季节。|Xiàtiān shì chī lìzhī de jìjié.|Mùa hè là mùa ăn vải.',
  '西红柿|xīhóngshì|tây hồng thị|cà chua|我会做西红柿炒鸡蛋。|Wǒ huì zuò xīhóngshì chǎo jīdàn.|Tôi biết làm món trứng xào cà chua.',
  '土豆|tǔdòu|thổ đậu|khoai tây|孩子们都喜欢吃土豆。|Háizimen dōu xǐhuan chī tǔdòu.|Bọn trẻ đều thích ăn khoai tây.',
  '白菜|báicài|bạch thái|cải thảo|冬天的白菜很便宜。|Dōngtiān de báicài hěn piányi.|Cải thảo mùa đông rất rẻ.',
  '黄瓜|huángguā|hoàng qua|dưa chuột|黄瓜可以生吃。|Huángguā kěyǐ shēng chī.|Dưa chuột có thể ăn sống.',
  '胡萝卜|húluóbo|hồ la bặc|cà rốt|胡萝卜对眼睛好。|Húluóbo duì yǎnjing hǎo.|Cà rốt tốt cho mắt.',
  '辣椒|làjiāo|lạt tiêu|ớt|我不吃辣椒。|Wǒ bù chī làjiāo.|Tôi không ăn ớt.',
  '大蒜|dàsuàn|đại toán|tỏi|炒青菜要放大蒜。|Chǎo qīngcài yào fàng dàsuàn.|Xào rau phải cho tỏi.'
], [
  'Khách|老板，芒果怎么卖？|Lǎobǎn, mángguǒ zěnme mài?|Ông chủ ơi, xoài bán thế nào?',
  'Người bán|十块一斤，很甜！|Shí kuài yì jīn, hěn tián!|Mười tệ một cân, ngọt lắm!',
  'Khách|葡萄呢？|Pútao ne?|Thế còn nho?',
  'Người bán|葡萄八块，今天刚到的。|Pútao bā kuài, jīntiān gāng dào de.|Nho tám tệ, hôm nay mới về.',
  'Khách|我要两斤芒果，一斤葡萄。|Wǒ yào liǎng jīn mángguǒ, yì jīn pútao.|Tôi lấy hai cân xoài, một cân nho.',
  'Người bán|一共二十八块。|Yígòng èrshíbā kuài.|Tổng cộng hai mươi tám tệ.'
], '果菜瓜豆');

window.ZH.addTopic('chude-06', 'Món ăn & đồ uống', '中国菜和饮料', 'Gọi tên món Trung Quốc phổ biến, các loại thịt và đồ uống.', [
  '饺子|jiǎozi|giảo tử|sủi cảo|过年的时候要吃饺子。|Guònián de shíhou yào chī jiǎozi.|Dịp Tết phải ăn sủi cảo.',
  '包子|bāozi|bao tử|bánh bao|早饭我吃了两个包子。|Zǎofàn wǒ chī le liǎng ge bāozi.|Bữa sáng tôi ăn hai cái bánh bao.',
  '馒头|mántou|man đầu|bánh màn thầu|北方人常吃馒头。|Běifāng rén cháng chī mántou.|Người miền Bắc hay ăn màn thầu.',
  '火锅|huǒguō|hỏa oa|lẩu|冬天吃火锅最舒服。|Dōngtiān chī huǒguō zuì shūfu.|Mùa đông ăn lẩu là thích nhất.',
  '烤鸭|kǎoyā|khảo áp|vịt quay|来北京一定要吃烤鸭。|Lái Běijīng yídìng yào chī kǎoyā.|Đến Bắc Kinh nhất định phải ăn vịt quay.',
  '豆腐|dòufu|đậu hủ|đậu phụ|麻婆豆腐有点儿辣。|Mápó dòufu yǒudiǎnr là.|Đậu phụ Tứ Xuyên hơi cay.',
  '牛肉|niúròu|ngưu nhục|thịt bò|我要一碗牛肉面。|Wǒ yào yì wǎn niúròu miàn.|Cho tôi một bát mì bò.',
  '猪肉|zhūròu|trư nhục|thịt lợn|猪肉今天贵了。|Zhūròu jīntiān guì le.|Hôm nay thịt lợn đắt lên rồi.',
  '鸡肉|jīròu|kê nhục|thịt gà|鸡肉比牛肉便宜。|Jīròu bǐ niúròu piányi.|Thịt gà rẻ hơn thịt bò.',
  '虾|xiā|hà|con tôm|这里的虾很新鲜。|Zhèlǐ de xiā hěn xīnxiān.|Tôm ở đây rất tươi.',
  '汤|tāng|thang|canh; súp|先喝一碗汤吧。|Xiān hē yì wǎn tāng ba.|Uống một bát canh trước đã.',
  '面包|miànbāo|diện bao|bánh mì|我早上吃面包。|Wǒ zǎoshang chī miànbāo.|Buổi sáng tôi ăn bánh mì.',
  '啤酒|píjiǔ|bì tửu|bia|开车不能喝啤酒。|Kāichē bù néng hē píjiǔ.|Lái xe thì không được uống bia.',
  '果汁|guǒzhī|quả trấp|nước ép hoa quả|你要果汁还是可乐？|Nǐ yào guǒzhī háishi kělè?|Bạn muốn nước ép hay coca?',
  '饮料|yǐnliào|ẩm liệu|đồ uống|你们喝什么饮料？|Nǐmen hē shénme yǐnliào?|Các bạn uống gì?'
], [
  'Phục vụ|几位？想吃点儿什么？|Jǐ wèi? Xiǎng chī diǎnr shénme?|Mấy người ạ? Muốn ăn gì ạ?',
  'An|两位。我们要一份饺子和一只烤鸭。|Liǎng wèi. Wǒmen yào yí fèn jiǎozi hé yì zhī kǎoyā.|Hai người. Cho chúng tôi một suất sủi cảo và một con vịt quay.',
  'Phục vụ|要不要来个汤？|Yào bu yào lái ge tāng?|Có lấy thêm canh không ạ?',
  'An|好，来一个豆腐汤。|Hǎo, lái yí ge dòufu tāng.|Được, cho một bát canh đậu phụ.',
  'Phục vụ|喝什么饮料？|Hē shénme yǐnliào?|Uống gì ạ?',
  'An|一瓶啤酒，一杯果汁。|Yì píng píjiǔ, yì bēi guǒzhī.|Một chai bia, một cốc nước ép.'
], '肉汤酒包');

window.ZH.addTopic('chude-07', 'Quần áo & phụ kiện', '服装配饰', 'Tên các loại quần áo, giày dép, phụ kiện; hỏi thử đồ.', [
  '外套|wàitào|ngoại sáo|áo khoác|今天冷，穿件外套吧。|Jīntiān lěng, chuān jiàn wàitào ba.|Hôm nay lạnh, mặc áo khoác vào đi.',
  '毛衣|máoyī|mao y|áo len|妈妈给我织了一件毛衣。|Māma gěi wǒ zhī le yí jiàn máoyī.|Mẹ đan cho tôi một chiếc áo len.',
  '牛仔裤|niúzǎikù|ngưu tể khố|quần bò|这条牛仔裤有点儿紧。|Zhè tiáo niúzǎikù yǒudiǎnr jǐn.|Chiếc quần bò này hơi chật.',
  '短裤|duǎnkù|đoản khố|quần đùi; quần soóc|夏天我常穿短裤。|Xiàtiān wǒ cháng chuān duǎnkù.|Mùa hè tôi hay mặc quần soóc.',
  '袜子|wàzi|miệt tử|tất; vớ|我买了三双袜子。|Wǒ mǎi le sān shuāng wàzi.|Tôi mua ba đôi tất.',
  '运动鞋|yùndòngxié|vận động hài|giày thể thao|跑步要穿运动鞋。|Pǎobù yào chuān yùndòngxié.|Chạy bộ phải đi giày thể thao.',
  '拖鞋|tuōxié|tha hài|dép lê|进门请换拖鞋。|Jìn mén qǐng huàn tuōxié.|Vào nhà xin thay dép lê.',
  '围巾|wéijīn|vi cân|khăn quàng cổ|这条围巾很暖和。|Zhè tiáo wéijīn hěn nuǎnhuo.|Chiếc khăn quàng này rất ấm.',
  '领带|lǐngdài|lĩnh đới|cà vạt|面试最好打领带。|Miànshì zuìhǎo dǎ lǐngdài.|Đi phỏng vấn tốt nhất nên thắt cà vạt.',
  '眼镜|yǎnjìng|nhãn kính|kính mắt|我找不到我的眼镜了。|Wǒ zhǎo bu dào wǒ de yǎnjìng le.|Tôi không tìm thấy kính của mình nữa.',
  '钱包|qiánbāo|tiền bao|ví tiền|我的钱包丢了！|Wǒ de qiánbāo diū le!|Tôi bị mất ví rồi!',
  '戒指|jièzhi|giới chỉ|nhẫn|他送她一枚戒指。|Tā sòng tā yì méi jièzhi.|Anh ấy tặng cô ấy một chiếc nhẫn.',
  '项链|xiàngliàn|hạng liên|dây chuyền|这条项链是金的。|Zhè tiáo xiàngliàn shì jīn de.|Sợi dây chuyền này bằng vàng.',
  '试衣间|shìyījiān|thí y gian|phòng thử đồ|试衣间在那边。|Shìyījiān zài nàbiān.|Phòng thử đồ ở bên kia.',
  '雨衣|yǔyī|vũ y|áo mưa|骑车下雨要穿雨衣。|Qí chē xià yǔ yào chuān yǔyī.|Đi xe gặp mưa phải mặc áo mưa.'
], [
  'Khách|这件外套可以试一下吗？|Zhè jiàn wàitào kěyǐ shì yíxià ma?|Chiếc áo khoác này thử được không?',
  'Nhân viên|可以，试衣间在那边。|Kěyǐ, shìyījiān zài nàbiān.|Được ạ, phòng thử đồ ở bên kia.',
  'Khách|有点儿大，有小一号的吗？|Yǒudiǎnr dà, yǒu xiǎo yí hào de ma?|Hơi rộng, có cỡ nhỏ hơn một số không?',
  'Nhân viên|有，你等一下。|Yǒu, nǐ děng yíxià.|Có ạ, chị đợi một chút.',
  'Khách|这条围巾也很好看。|Zhè tiáo wéijīn yě hěn hǎokàn.|Chiếc khăn quàng này cũng đẹp.',
  'Nhân viên|一起买可以打九折。|Yìqǐ mǎi kěyǐ dǎ jiǔ zhé.|Mua cùng nhau được giảm 10%.'
], '衣鞋包镜');

window.ZH.addTopic('chude-08', 'Động vật', '动物', 'Tên các con vật nuôi và động vật hoang dã quen thuộc.', [
  '动物|dòngwù|động vật|động vật|你喜欢什么动物？|Nǐ xǐhuan shénme dòngwù?|Bạn thích con vật gì?',
  '狗|gǒu|cẩu|con chó|我家有一只小狗。|Wǒ jiā yǒu yì zhī xiǎo gǒu.|Nhà tôi có một chú chó nhỏ.',
  '猫|māo|miêu|con mèo|猫在床上睡觉。|Māo zài chuáng shang shuìjiào.|Con mèo đang ngủ trên giường.',
  '猪|zhū|trư|con lợn|农村很多人家养猪。|Nóngcūn hěn duō rénjiā yǎng zhū.|Ở nông thôn nhiều nhà nuôi lợn.',
  '牛|niú|ngưu|con bò; trâu|牛在地里吃草。|Niú zài dì li chī cǎo.|Con bò đang ăn cỏ ngoài đồng.',
  '马|mǎ|mã|con ngựa|你会骑马吗？|Nǐ huì qí mǎ ma?|Bạn có biết cưỡi ngựa không?',
  '羊|yáng|dương|con dê; con cừu|山上有很多羊。|Shān shang yǒu hěn duō yáng.|Trên núi có rất nhiều dê.',
  '鸡|jī|kê|con gà|公鸡早上叫。|Gōngjī zǎoshang jiào.|Gà trống gáy vào buổi sáng.',
  '鸭子|yāzi|áp tử|con vịt|河里有几只鸭子。|Hé li yǒu jǐ zhī yāzi.|Dưới sông có mấy con vịt.',
  '老虎|lǎohǔ|lão hổ|con hổ|老虎是很危险的动物。|Lǎohǔ shì hěn wēixiǎn de dòngwù.|Hổ là loài vật rất nguy hiểm.',
  '熊猫|xióngmāo|hùng miêu|gấu trúc|熊猫喜欢吃竹子。|Xióngmāo xǐhuan chī zhúzi.|Gấu trúc thích ăn tre.',
  '猴子|hóuzi|hầu tử|con khỉ|猴子很聪明。|Hóuzi hěn cōngming.|Khỉ rất thông minh.',
  '大象|dàxiàng|đại tượng|con voi|大象的鼻子很长。|Dàxiàng de bízi hěn cháng.|Vòi con voi rất dài.',
  '蛇|shé|xà|con rắn|我很怕蛇。|Wǒ hěn pà shé.|Tôi rất sợ rắn.',
  '老鼠|lǎoshǔ|lão thử|con chuột|厨房里有老鼠！|Chúfáng li yǒu lǎoshǔ!|Trong bếp có chuột!'
], [
  'Bé An|妈妈，我们去动物园吧！|Māma, wǒmen qù dòngwùyuán ba!|Mẹ ơi, mình đi sở thú đi!',
  'Mẹ|好啊，你想看什么动物？|Hǎo a, nǐ xiǎng kàn shénme dòngwù?|Được thôi, con muốn xem con gì?',
  'Bé An|我想看熊猫和大象。|Wǒ xiǎng kàn xióngmāo hé dàxiàng.|Con muốn xem gấu trúc và voi.',
  'Mẹ|还有老虎和猴子。|Hái yǒu lǎohǔ hé hóuzi.|Còn có hổ và khỉ nữa.',
  'Bé An|我不想看蛇，我怕。|Wǒ bù xiǎng kàn shé, wǒ pà.|Con không muốn xem rắn đâu, con sợ.',
  'Mẹ|没关系，我们不去看蛇。|Méi guānxi, wǒmen bú qù kàn shé.|Không sao, mình không đi xem rắn.'
], '狗猫马牛');

window.ZH.addTopic('chude-09', 'Thiên nhiên & địa lý', '大自然', 'Núi, sông, biển, bầu trời; tả phong cảnh, thành phố và nông thôn.', [
  '山|shān|sơn|núi|这座山很高。|Zhè zuò shān hěn gāo.|Ngọn núi này rất cao.',
  '河|hé|hà|sông|河边有很多树。|Hé biān yǒu hěn duō shù.|Bên bờ sông có nhiều cây.',
  '海|hǎi|hải|biển|我们夏天去海边玩儿。|Wǒmen xiàtiān qù hǎibiān wánr.|Mùa hè chúng tôi ra biển chơi.',
  '湖|hú|hồ|hồ nước|西湖非常有名。|Xīhú fēicháng yǒumíng.|Tây Hồ vô cùng nổi tiếng.',
  '岛|dǎo|đảo|hòn đảo|这个岛上没有人住。|Zhège dǎo shang méiyǒu rén zhù.|Trên hòn đảo này không có người ở.',
  '沙滩|shātān|sa than|bãi cát|孩子们在沙滩上玩儿。|Háizimen zài shātān shang wánr.|Bọn trẻ chơi trên bãi cát.',
  '天空|tiānkōng|thiên không|bầu trời|今天的天空特别蓝。|Jīntiān de tiānkōng tèbié lán.|Bầu trời hôm nay đặc biệt xanh.',
  '云|yún|vân|mây|天上有很多白云。|Tiān shang yǒu hěn duō bái yún.|Trên trời có nhiều mây trắng.',
  '月亮|yuèliang|nguyệt lượng|mặt trăng|中秋节的月亮最圆。|Zhōngqiū Jié de yuèliang zuì yuán.|Trăng Trung thu tròn nhất.',
  '星星|xīngxing|tinh tinh|ngôi sao|农村晚上能看见很多星星。|Nóngcūn wǎnshang néng kànjiàn hěn duō xīngxing.|Ở nông thôn buổi tối nhìn thấy rất nhiều sao.',
  '石头|shítou|thạch đầu|hòn đá|小心脚下的石头。|Xiǎoxīn jiǎo xià de shítou.|Cẩn thận hòn đá dưới chân.',
  '风景|fēngjǐng|phong cảnh|phong cảnh|这里的风景真美！|Zhèlǐ de fēngjǐng zhēn měi!|Phong cảnh ở đây đẹp thật!',
  '农村|nóngcūn|nông thôn|nông thôn|我在农村长大。|Wǒ zài nóngcūn zhǎngdà.|Tôi lớn lên ở nông thôn.',
  '城市|chéngshì|thành thị|thành phố|上海是一个大城市。|Shànghǎi shì yí ge dà chéngshì.|Thượng Hải là một thành phố lớn.',
  '世界|shìjiè|thế giới|thế giới|我想去世界各地旅游。|Wǒ xiǎng qù shìjiè gè dì lǚyóu.|Tôi muốn đi du lịch khắp thế giới.'
], [
  'Đức|假期你想去山上还是海边？|Jiàqī nǐ xiǎng qù shān shang háishi hǎibiān?|Kỳ nghỉ bạn muốn lên núi hay ra biển?',
  'Linh|海边！我喜欢沙滩和大海。|Hǎibiān! Wǒ xǐhuan shātān hé dàhǎi.|Ra biển! Mình thích bãi cát và biển cả.',
  'Đức|我更喜欢山，风景很美，空气也好。|Wǒ gèng xǐhuan shān, fēngjǐng hěn měi, kōngqì yě hǎo.|Mình thích núi hơn, phong cảnh đẹp, không khí cũng trong lành.',
  'Linh|那我们先去山上，再去海边。|Nà wǒmen xiān qù shān shang, zài qù hǎibiān.|Vậy mình lên núi trước, rồi ra biển.',
  'Đức|好主意！晚上还能看星星。|Hǎo zhǔyi! Wǎnshang hái néng kàn xīngxing.|Ý hay! Buổi tối còn ngắm sao được.',
  'Linh|太好了，就这么定了！|Tài hǎo le, jiù zhème dìng le!|Tuyệt quá, quyết vậy nhé!'
], '山河海天');

window.ZH.addTopic('chude-10', 'Nghề nghiệp', '各种职业', 'Hỏi và nói về nghề nghiệp của mình và người khác.', [
  '司机|sījī|tư cơ|tài xế|我爸爸是出租车司机。|Wǒ bàba shì chūzūchē sījī.|Bố tôi là tài xế taxi.',
  '厨师|chúshī|trù sư|đầu bếp|这家饭店的厨师很有名。|Zhè jiā fàndiàn de chúshī hěn yǒumíng.|Đầu bếp của nhà hàng này rất nổi tiếng.',
  '警察|jǐngchá|cảnh sát|cảnh sát|有问题可以找警察。|Yǒu wèntí kěyǐ zhǎo jǐngchá.|Có chuyện gì có thể tìm cảnh sát.',
  '律师|lǜshī|luật sư|luật sư|她想当律师。|Tā xiǎng dāng lǜshī.|Cô ấy muốn làm luật sư.',
  '工程师|gōngchéngshī|công trình sư|kỹ sư|我哥哥是电脑工程师。|Wǒ gēge shì diànnǎo gōngchéngshī.|Anh trai tôi là kỹ sư máy tính.',
  '会计|kuàijì|hội kế|kế toán|会计每个月都很忙。|Kuàijì měi ge yuè dōu hěn máng.|Kế toán tháng nào cũng rất bận.',
  '秘书|mìshū|bí thư|thư ký|经理的秘书会说汉语。|Jīnglǐ de mìshū huì shuō Hànyǔ.|Thư ký của giám đốc biết nói tiếng Trung.',
  '演员|yǎnyuán|diễn viên|diễn viên|这个演员演得很好。|Zhège yǎnyuán yǎn de hěn hǎo.|Diễn viên này diễn rất hay.',
  '歌手|gēshǒu|ca thủ|ca sĩ|她是一个很有名的歌手。|Tā shì yí ge hěn yǒumíng de gēshǒu.|Cô ấy là một ca sĩ rất nổi tiếng.',
  '画家|huàjiā|họa gia|họa sĩ|那位画家画了很多山水画。|Nà wèi huàjiā huà le hěn duō shānshuǐ huà.|Vị họa sĩ đó vẽ rất nhiều tranh sơn thủy.',
  '作家|zuòjiā|tác gia|nhà văn|我想成为作家。|Wǒ xiǎng chéngwéi zuòjiā.|Tôi muốn trở thành nhà văn.',
  '科学家|kēxuéjiā|khoa học gia|nhà khoa học|小时候我想当科学家。|Xiǎoshíhou wǒ xiǎng dāng kēxuéjiā.|Hồi nhỏ tôi muốn làm nhà khoa học.',
  '军人|jūnrén|quân nhân|quân nhân; bộ đội|我爷爷以前是军人。|Wǒ yéye yǐqián shì jūnrén.|Ông nội tôi trước đây là bộ đội.',
  '商人|shāngrén|thương nhân|thương nhân; người buôn bán|他是做服装生意的商人。|Tā shì zuò fúzhuāng shēngyi de shāngrén.|Anh ấy là thương nhân buôn quần áo.',
  '农民|nóngmín|nông dân|nông dân|农民每天很早起床。|Nóngmín měitiān hěn zǎo qǐchuáng.|Nông dân ngày nào cũng dậy rất sớm.'
], [
  'Nam|你做什么工作？|Nǐ zuò shénme gōngzuò?|Bạn làm nghề gì?',
  'Vy|我是会计，在一家公司工作。|Wǒ shì kuàijì, zài yì jiā gōngsī gōngzuò.|Mình là kế toán, làm ở một công ty.',
  'Nam|你喜欢你的工作吗？|Nǐ xǐhuan nǐ de gōngzuò ma?|Bạn có thích công việc của mình không?',
  'Vy|还可以，就是月底很忙。你呢？|Hái kěyǐ, jiùshì yuèdǐ hěn máng. Nǐ ne?|Cũng được, chỉ là cuối tháng rất bận. Còn bạn?',
  'Nam|我是工程师，以前是司机。|Wǒ shì gōngchéngshī, yǐqián shì sījī.|Mình là kỹ sư, trước đây làm tài xế.',
  'Vy|真厉害！|Zhēn lìhai!|Giỏi thật!'
], '工师民家');
