# HSK4 — đợt 1, Hanban 2012

## Kết quả
- hsk4.txt: 600 dòng, 600 từ khác nhau, theo thứ tự nguồn 2012.
- Đã có trong vocab toàn bộ HSK1–6: 137 từ. Thiếu trước đợt này: 463 từ.
- Nửa đầu lấy ceil(463/2) = 232 từ: từ 按照 đến 毛巾 trong danh sách thiếu. Chỉ thay thứ tự khi gom chủ đề.
- Bổ sung 21 bài hsk4-11…hsk4-31: 20 bài × 11 từ, 1 bài × 12 từ (hsk4-19).
- Còn lại 231 từ, bắt đầu 美丽 và kết thúc 座, lưu nguyên thứ tự ở con-lai-hsk4.txt.
- HSK4 hiện có 31 bài / 352 mục vocab. Đây là số mục riêng khóa, không phải tổng chuẩn phân bố trên toàn bộ lộ trình.
- Giữ nguyên desc và toàn bộ 10 bài cũ. Không sửa data nào khác.

| ID | Bài mới | Từ |
|---|---|---:|
| hsk4-11 | Đăng ký lớp nâng cao | 11 |
| hsk4-12 | Gửi hồ sơ và tài liệu | 11 |
| hsk4-13 | Mời bạn ăn tối | 11 |
| hsk4-14 | Chuyến tham quan cùng bạn quốc tế | 11 |
| hsk4-15 | Dạo phố và tìm chỗ ăn | 11 |
| hsk4-16 | Tổ chức đêm biểu diễn | 11 |
| hsk4-17 | Xin lỗi và nói cho rõ | 11 |
| hsk4-18 | Chơi cùng các em nhỏ | 11 |
| hsk4-19 | Dọn phòng cuối tuần | 12 |
| hsk4-20 | Chăm sóc sức khỏe và diện mạo | 11 |
| hsk4-21 | Kỳ nghỉ và bạn cũ | 11 |
| hsk4-22 | Nhận một cơ hội mới | 11 |
| hsk4-23 | Một buổi học ngoài thiên nhiên | 11 |
| hsk4-24 | Động viên nhau theo đuổi ước mơ | 11 |
| hsk4-25 | Hỏi thông tin khi gặp sự cố | 11 |
| hsk4-26 | Kịp giờ lên đường | 11 |
| hsk4-27 | Góp ý cho hoạt động của lớp | 11 |
| hsk4-28 | Đổi kế hoạch vì trời mưa | 11 |
| hsk4-29 | Tính chi phí cho một hoạt động | 11 |
| hsk4-30 | Cùng sửa một sai sót | 11 |
| hsk4-31 | Kể chuyện học một kỹ năng mới | 11 |

## Nguồn
- Bảng đích: 新汉语水平考试（HSK）词汇（2012年修订版）, hệ sáu cấp, không phải HSK 3.0.
- [Bản chuyển văn bản bảng 2012](https://raw.githubusercontent.com/trevorld/Hanzi_Stats/master/data/HSK-2012-words.txt), dòng 601–1200 (đếm từ 1).
- [Xuất xứ bản chuyển](https://github.com/trevorld/Hanzi_Stats): xuất sheet đầu của bản sao HSK-2012.xls từ files.hskhsk.com; dùng nhất quán với các đợt HSK1–3.
- [Đường dẫn XLS chính thức cũ](http://www.chinesetest.cn/userfiles/file/HSK/HSK-2012.xls) không truy cập được trong đợt trước. Không tuyên bố đã tải lại XLS gốc trong đợt này. Nội dung bản chuyển đã đọc qua web; tải trực tiếp bằng fetch trong Node bị hạn chế mạng.
- Tập thiếu so theo hz chính xác ở vocab của toàn bộ data/hsk*.js trước bổ sung, không tính các khóa khác hoặc câu ví dụ. thieu-hsk4.txt là ảnh chụp trước đợt 1, không rút gọn sau khi soạn.

## Rà nội dung
- Mỗi bài có goal, title/titleZh, 11–12 vocab với câu ví dụ mới, 2 điểm ngữ pháp × 2 ví dụ, 8 lượt thoại có tên Lan (Việt Nam) / Lý Minh (Trung Quốc), 5–6 chữ đơn trong vocab, video null.
- Đối chiếu point của toàn bộ HSK1–6. Các từ nối đã dạy như 不管、即使、既然、不得不 chỉ được thêm vocab, không lặp thành điểm grammar mới.
- Phân biệt bổ ngữ mới: 起来 chỉ cảm nhận / nhớ ra khác 起来 bắt đầu; 下去 tiếp diễn khác 来/去 hướng đơn; 出来 nhận biết khác chuyển động; 掉 loại bỏ khác 掉 rơi. Bài về số dùng 遍 trọn lượt, tỷ lệ %, 倍 và độ chênh cụ thể.
- Đã rà pinyin và Hán Việt từng mục; bảng đối chiếu: pinyin-han-viet-hsk4-dot1.tsv. Các mục động-tân trong vocab được viết liền theo yêu cầu: dǎzhāohu, fàngshǔjià, kāiwánxiào.
- [垃圾](https://hvdic.thivien.net/whv/垃圾) chọn lạp sắc, nên 垃圾桶 = lạp sắc dũng; [逛](https://hvdic.thivien.net/whv/逛) = cuống; [丟](https://hvdic.thivien.net/whv/丟) = đâu; [够](https://hvdic.thivien.net/hv/cú) = cú.
- 活泼 thống nhất huópō (có biến thể nhẹ âm huópo). Các từ đa âm được chọn một nghĩa rõ trong ví dụ: 假 jiǎ giả, 干 gān khô, 空 kōng rỗng, 当 dāng làm, 倒 dào rót/đổ. 寒假 và 放暑假 dùng jià nghỉ phép.
- Không có ví dụ vocab hay câu thoại mới trùng nguyên văn với ví dụ/thoại đã có ở các khóa cũ.

## Tự kiểm
PowerShell không tìm thấy lệnh node (CommandNotFoundException). Đã thực thi nguyên nội dung hai script trong Node runtime/node_repl với vm và đúng đối số, không sửa check-bai.js hay lọc kết quả để tạo KHONG LOI.

Lệnh tổng, đổi phần thống kê thành hsk4:

    VD 他 / 她
    hsk4 31 bai 352 tu

VD là mục cũ hsk1-02, ngoài phạm vi; không có TRUNG TU, TRUNG NP, WRITE hoặc VD mới.

Nguyên script node codex/check-bai.js hsk4-1 hsk4-2 hsk4-3 hsk4-4:

    22 bai, 244 tu
    KHONG LOI

Tiền tố hsk4-1 chọn cả hsk4-10 cũ (12 từ), nên tổng kiểm là 22 bài / 244 từ. Không cần bỏ cảnh báo cũ để được KHONG LOI.

verify-hsk4.cjs kiểm tập chuẩn/thiếu, đúng nửa đầu và phần còn lại, cấu trúc, pinyin từ liền, từ trùng, point mới, chữ viết, bảo toàn bài cũ/desc và SHA-256 mọi file data khác:

    KHONG LOI: 600 tu chuan; 463 tu thieu; 21 bai / 232 tu moi; 231 tu con lai.
    Bai cu, desc va cac file data khac giu nguyen.

Chạy lại từ thư mục gốc khi có Node CLI:

    node codex/hsk-list/check-original-hsk4.cjs
    node codex/check-bai.js hsk4-1 hsk4-2 hsk4-3 hsk4-4
    node codex/hsk-list/verify-hsk4.cjs

## Đợt sau
Đọc con-lai-hsk4.txt (231 từ), bắt đầu bài hsk4-32. Kiểm lại vocab hiện có trước khi bù để tránh trùng nếu dữ liệu thay đổi. Cập nhật desc khi hoàn tất đợt 2. Bộ check-bai chỉ kiểm số âm và cấu trúc Hán Việt, không tự chứng minh đúng thanh/đúng nghĩa; phần này đã được rà riêng. Không còn mục ngôn ngữ chưa chốt trong đợt 1.
