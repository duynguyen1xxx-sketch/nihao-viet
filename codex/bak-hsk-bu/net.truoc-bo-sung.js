/* Khóa 0b: Nét cơ bản & quy tắc viết (Claude soạn). Chạm từng ô để xem chữ ví dụ viết từng nét. */
(window.ZH = window.ZH || { levels: [] }).levels.push({
  id: 'net', order: 2, icon: '笔', color: '#8A5A2B',
  title: 'Nhập môn – Cách viết chữ Hán',
  desc: 'Các nét cơ bản, quy tắc thứ tự nét và bộ thủ hay gặp.',
  lessons: [
    {
      id: 'net-01', title: 'Các nét cơ bản', titleZh: '基本笔画',
      goal: 'Chữ Hán nào cũng ghép từ khoảng 8 nét chính. Chạm từng nét để xem chữ ví dụ được viết ra sao.',
      notes: [{ t: 'Cầm bút', d: 'Viết trong ô vuông kẻ chữ 米. Mỗi chữ chiếm đều ô, dù ít nét hay nhiều nét. Nét ngang hơi đi lên sang phải, nét sổ thẳng đứng.' }],
      items: [
        { k: '一', h: 'Ngang 横 héng: trái sang phải', say: '横', char: '一' },
        { k: '丨', h: 'Sổ 竖 shù: trên xuống dưới', say: '竖', char: '十' },
        { k: '丿', h: 'Phẩy 撇 piě: phải xuống trái', say: '撇', char: '人' },
        { k: '㇏', h: 'Mác 捺 nà: trái xuống phải', say: '捺', char: '八' },
        { k: '丶', h: 'Chấm 点 diǎn', say: '点', char: '六' },
        { k: '㇀', h: 'Hất 提 tí: trái dưới lên phải', say: '提', char: '我' },
        { k: '𠃍', h: 'Ngang gập 横折 héngzhé', say: '横折', char: '口' },
        { k: '亅', h: 'Sổ móc 竖钩 shùgōu', say: '竖钩', char: '小' },
        { k: '𠃌', h: 'Ngang gập móc 横折钩', say: '横折钩', char: '月' },
        { k: '乚', h: 'Sổ cong móc 竖弯钩', say: '竖弯钩', char: '儿' },
      ]
    },
    {
      id: 'net-02', title: 'Quy tắc thứ tự nét', titleZh: '笔顺规则',
      goal: 'Viết đúng thứ tự thì chữ đẹp, nhanh, và tra từ điển viết tay mới nhận ra. Chạm từng quy tắc để xem ví dụ.',
      items: [
        { k: '十', h: '1. Ngang trước, sổ sau', say: '十', char: '十' },
        { k: '人', h: '2. Phẩy trước, mác sau', say: '人', char: '人' },
        { k: '三', h: '3. Trên trước, dưới sau', say: '三', char: '三' },
        { k: '川', h: '4. Trái trước, phải sau', say: '川', char: '川' },
        { k: '月', h: '5. Ngoài trước, trong sau', say: '月', char: '月' },
        { k: '国', h: '6. Vào nhà rồi mới đóng cửa', say: '国', char: '国' },
        { k: '小', h: '7. Giữa trước, hai bên sau', say: '小', char: '小' },
        { k: '这', h: '8. Bộ 辶 viết sau cùng', say: '这', char: '这' },
      ]
    },
    {
      id: 'net-03', title: 'Bộ thủ thường gặp', titleZh: '常用部首',
      goal: 'Bộ thủ gợi nghĩa của chữ. Biết bộ 氵 (nước) thì đoán được 河, 海, 洗 đều liên quan đến nước.',
      items: [
        { k: '亻', h: 'nhân đứng: người · 你 他 们', say: '你', char: '你' },
        { k: '氵', h: 'thủy: nước · 汉 河 洗', say: '河', char: '河' },
        { k: '口', h: 'khẩu: miệng · 吃 喝 叫', say: '吃', char: '吃' },
        { k: '女', h: 'nữ: phụ nữ · 妈 她 好', say: '妈', char: '妈' },
        { k: '木', h: 'mộc: cây · 林 树 椅', say: '林', char: '林' },
        { k: '扌', h: 'thủ: tay · 打 找 拿', say: '打', char: '打' },
        { k: '讠', h: 'ngôn: lời nói · 说 话 语', say: '说', char: '说' },
        { k: '艹', h: 'thảo: cỏ · 茶 花 菜', say: '茶', char: '茶' },
        { k: '日', h: 'nhật: mặt trời · 明 早 时', say: '明', char: '明' },
        { k: '忄', h: 'tâm đứng: lòng · 忙 快 情', say: '忙', char: '忙' },
        { k: '钅', h: 'kim: kim loại · 钱 银 铁', say: '钱', char: '钱' },
        { k: '饣', h: 'thực: ăn · 饭 饿 饱', say: '饭', char: '饭' },
      ]
    },
  ]
});
