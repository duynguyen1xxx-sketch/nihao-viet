# Bù từ HSK3 — Hanban 2012

## Kết quả
- Bảng chuẩn: 300 mục, 298 chuỗi chữ khác nhau. Giữ hai dòng 花 (danh từ/động từ) và hai dòng 只 (lượng từ/phó từ) đúng thứ tự bảng 2012; bỏ chú thích từ loại, không tự thêm từ.
- Trước bổ sung: 126 chuỗi đã có trong vocab toàn lộ trình HSK; còn thiếu 172 chuỗi.
- Bổ sung: 16 bài, 12 bài có 11 từ và 4 bài có 10 từ; phủ hết 172 mục thiếu, không thêm từ ngoài tập thiếu.
- Khóa HSK3: 10 bài / 120 mục → 26 bài / 292 mục. desc đã cập nhật. Không đồng nhất số mục trong riêng khóa với số mục chuẩn được phân bố trên toàn lộ trình.
- Giữ nguyên 10 bài cũ; chỉ nối cuối lessons. Không sửa bất kỳ file data nào khác.

| ID | Tên bài | Số từ |
|---|---|---:|
| hsk3-11 | Gặp gia đình bạn | 11 |
| hsk3-12 | Một ngày ở lớp mới | 11 |
| hsk3-13 | Chuẩn bị đi du học | 11 |
| hsk3-14 | Nhờ bạn giúp ôn bài | 11 |
| hsk3-15 | Gọi bữa nhẹ ở quán | 11 |
| hsk3-16 | Đến nhà bạn dự tiệc | 11 |
| hsk3-17 | Chọn hoạt động cuối tuần | 11 |
| hsk3-18 | Xem động vật trong công viên | 11 |
| hsk3-19 | Đón bạn đi thăm thành phố | 11 |
| hsk3-20 | Đổi chiếc túi vừa mua | 11 |
| hsk3-21 | Chia sẻ ảnh và tin tức | 11 |
| hsk3-22 | Khi bạn có chuyện buồn | 10 |
| hsk3-23 | Gặp lại bạn cũ | 11 |
| hsk3-24 | Một buổi sáng nhiều việc | 10 |
| hsk3-25 | Cùng nhóm chọn lịch đi chơi | 10 |
| hsk3-26 | Xử lý sự cố trong phòng nghỉ | 10 |

## Nguồn và cách đối chiếu
- Bảng đích: 新汉语水平考试（HSK）词汇（2012年修订版）, không phải HSK 3.0.
- [Bản chuyển văn bản từ bảng 2012](https://raw.githubusercontent.com/trevorld/Hanzi_Stats/master/data/HSK-2012-words.txt), các dòng 301–600 (đếm từ 1).
- [Thuyết minh xuất xứ bản chuyển](https://github.com/trevorld/Hanzi_Stats): xuất sheet đầu từ bản sao HSK-2012.xls trên files.hskhsk.com.
- [Đường dẫn XLS chính thức cũ](http://www.chinesetest.cn/userfiles/file/HSK/HSK-2012.xls). Đường dẫn này không truy cập được trong đợt HSK1–2; đợt này tiếp tục dùng cùng bản chuyển đã đối chiếu, không tuyên bố đã tải XLS gốc.
- hsk3.txt giữ đủ 300 dòng và thứ tự bản gốc. thieu-hsk3.txt lưu tập thiếu trước khi bù (172 dòng khác nhau), không xóa rỗng sau khi bù.
- So khớp chính xác hz trong vocab của tất cả data/hsk*.js; không tính ví dụ, grammar, thoại hoặc vocab chude/giaotiep/thucte. Mục trùng chữ nhưng khác từ loại không nhân đôi trong vocab. 过、还、长 đã có hz ở cấp dưới nên không thêm lại theo quy tắc này; đây là phủ mặt chữ, không phải kiểm toán đầy đủ mọi nghĩa/cách đọc của mục cũ.
- 只 được thêm một mục: py chính zhī, hv chích (隻), nghĩa lượng từ; vi và ex cũng nêu zhǐ = chỉ. Câu ví dụ chứa cả hai cách dùng. 花 đã có ở bài cũ; nghĩa dành thời gian được dạy ở grammar hsk3-21.

## Chất lượng nội dung
- Mỗi bài: goal, 10–11 vocab kèm ex mới, 2 grammar với 2 ví dụ/điểm, 8 lượt thoại Lan (Việt Nam)–Lý Minh (Trung Quốc), 6 chữ đơn thuộc vocab, video null.
- Đã đối chiếu toàn bộ point HSK1–6; 32 điểm mới không trùng point cũ. Các phân biệt có chủ đích: 又 + động từ (lặp lại) khác 又…又… (hai đặc điểm); 除了…都… (loại trừ) khác 除了…还… (cộng thêm); V₁着V₂ (trạng thái kèm hành động) khác một động từ + 着.
- Những từ ngữ pháp đã có bài dạy như 把、被、如果、只有…才… chỉ bổ sung vocab và ví dụ, không đặt lại thành grammar mới.
- Ví dụ vocab và thoại mới đã kiểm tra không trùng nguyên văn với ví dụ/thoại của các khóa cũ, kể cả khóa chủ đề.
- Đã rà từng pinyin và Hán Việt: xem pinyin-han-viet-hsk3.tsv. Bộ check-bai chỉ kiểm số âm, không xác nhận đúng thanh hay nghĩa; đã rà thêm thủ công.
- Sửa các mục dễ nhầm theo [Từ điển Hán Nôm: 胖](https://hvdic.thivien.net/whv/胖) = bàn; [愛好](https://hvdic.thivien.net/whv/愛好) = ái hiếu; [隻](https://hvdic.thivien.net/whv/隻) = chích. Đã kiểm thêm [啤](https://hvdic.thivien.net/whv/啤), [臉](https://hvdic.thivien.net/whv/臉), [鍛](https://hvdic.thivien.net/whv/鍛), [比較](https://hvdic.thivien.net/whv/比較).

## Tự kiểm đã chạy
Dùng runtime Node qua node_repl/vm để thực thi nguyên nội dung script kiểm tra với cùng đối số; không thay mã check-bai.js. CLI node trong PowerShell không có sẵn ở phiên làm việc trước, nên không tuyên bố đã chạy thành công qua PowerShell.

1. Nội dung lệnh tự kiểm cũ, đổi mảng cấp cần thống kê thành ['hsk3']: lưu ở check-original-hsk3.cjs. Kết quả ở check-original-hsk3-result.txt:

    VD 他 / 她
    hsk3 26 bai 292 tu

   Cảnh báo VD thuộc mục cũ hsk1-02, ngoài phạm vi được sửa. Không có TRUNG TU, TRUNG NP, WRITE hay VD mới từ phần bổ sung HSK3.

2. Nguyên nội dung node codex/check-bai.js hsk3-1 hsk3-2, kết quả ở check-bai-hsk3-result.txt:

    17 bai, 184 tu
    KHONG LOI

   Tiền tố hsk3-1 chọn cả bài cũ hsk3-10 (12 từ), nên đếm 17 bài / 184 từ; riêng phần mới là 16 bài / 172 từ. Không cần lọc hay bỏ cảnh báo nào để có KHONG LOI ở lần chạy cuối.

3. verify-hsk3.cjs kiểm tra số dòng chuẩn, tập thiếu trước bù, phủ đủ sau bù, số lượng và cấu trúc bài, trùng từ/point, ví dụ, write và SHA-256 bảo toàn toàn bộ bài cũ/các file data khác. Kết quả: PASS; xem verify-hsk3-result.txt.

Chạy lại từ thư mục gốc:

    node codex/hsk-list/check-original-hsk3.cjs
    node codex/check-bai.js hsk3-1 hsk3-2
    node codex/hsk-list/verify-hsk3.cjs

## Chỗ còn cần lưu ý
Không còn mục pinyin/Hán Việt mới nào đang đánh dấu chưa chắc. Giới hạn nguồn: dùng bản chuyển của bảng 2012, chưa tải trực tiếp XLS chính thức. Lệnh tổng còn cảnh báo VD cũ tại HSK1 như trên; không sửa vượt phạm vi.
