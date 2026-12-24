# Bù từ HSK 1–2 — 17/12/2026

## Nguồn và cách chép bảng chuẩn
- Bảng đích: 新汉语水平考试（HSK）词汇（2012年修订版）, hệ 6 cấp.
- Đường dẫn Hanban/ChineseTest gốc: http://www.chinesetest.cn/userfiles/file/HSK/HSK-2012.xls (không truy cập được trong phiên này).
- Bản chuyển văn bản dùng để đối chiếu: https://raw.githubusercontent.com/trevorld/Hanzi_Stats/master/data/HSK-2012-words.txt
- Thuyết minh nguồn của bản chuyển: https://github.com/trevorld/Hanzi_Stats (xuất từ sheet đầu của bản sao HSK-2012.xls trên files.hskhsk.com).
- Đối chiếu bổ sung bản chép mang tiêu đề 2012: https://www.scribd.com/document/621864552/ (tên đầy đủ: 新汉语水平考试（HSK）词汇（2012年修订版）).
- Không dùng cihui.pdf đời trước: bản đó có 饭馆, 零 ở cấp 1, 船 ở cấp 2; khác bản sửa đổi 2012.
- hsk1.txt giữ đúng thứ tự 150 mục cấp 1; hsk2.txt giữ đúng thứ tự 150 mục MỚI cấp 2, không cộng lại cấp 1. Bỏ chú thích từ loại trong ngoặc, không thêm từ.
- Bản 2012 có 对（形容词） và 对（介词） là hai mục. Vì yêu cầu chỉ ghi chữ, hsk2.txt giữ hai dòng 对 liên tiếp (dòng 24–25): 150 mục nhưng 149 chuỗi chữ khác nhau. Khi bù vocab chỉ thêm một 对, dạy cả hai nghĩa và có ví dụ chứa cả hai; không tạo TRUNG TU.
- Hai cặp 虽然……但是…… và 因为……所以…… được giữ nguyên mỗi cặp một dòng theo bảng gốc, không tự tách thành bốn mục.

## Quy tắc tính thiếu
So khớp chính xác toàn bộ hz trong vocab của tất cả data/hsk*.js. Không tính grammar, ví dụ, hội thoại hay khóa chude/giaotiep/thucte là đã có vocab HSK. Không coi một chữ nằm trong từ ghép là đã có mục từ độc lập. Mục cũ 他 / 她 không bằng 他 hoặc 她, nên thêm hai mục riêng và giữ nguyên mục cũ theo yêu cầu.

thieu-hsk1.txt và thieu-hsk2.txt là ảnh chụp danh sách thiếu TRƯỚC bổ sung, giữ lại để truy vết, không xóa rỗng sau khi bù. Không có mục nào trong hai bảng chuẩn còn thiếu trên toàn lộ trình HSK sau bổ sung.

## Bài mới
| Cấp / ID | Bài | Số mục |
|---|---|---:|
| hsk1-11 | Cùng bạn học đọc sách | 10 |
| hsk1-12 | Đến thăm nhà bạn | 10 |
| hsk1-13 | Một buổi chiều ở nhà | 10 |
| hsk1-14 | Hẹn ăn trưa ở Bắc Kinh | 9 |
| hsk2-11 | Đọc báo cùng bạn học | 10 |
| hsk2-12 | Kể về sinh nhật năm ngoái | 10 |
| hsk2-13 | Hẹn nhau đi thư viện | 10 |

HSK1 bù 39 mục: 10 bài / 119 mục → 14 bài / 158 mục. HSK2 bù 30 mục: 10 bài / 120 mục → 13 bài / 150 mục. Số mục trong khóa không đồng nghĩa số mục chuẩn: các bài cũ có từ ngoài bảng, mục gộp, và một số từ cấp 2 đã nằm trong HSK1. Không di chuyển hoặc sửa bài cũ.

Mỗi bài mới có goal, 2 điểm grammar và 2 ví dụ/điểm, 8 lượt thoại giữa Lan (Việt Nam) và Lý Minh (Trung Quốc), 6 chữ đơn luyện viết, video null. Đã rà tất cả trường point của HSK1–6 trước khi soạn; không thêm point trùng. Các liên từ trong vocab dùng lại kiến thức grammar cũ, không lập lại thành điểm grammar mới. Ví dụ từ mới và thoại không trùng nguyên văn ví dụ/thoại cũ đã kiểm tra.

## Tự kiểm và giới hạn
- Đã chạy nguyên nội dung JavaScript của lệnh người dùng cung cấp trong runtime Node qua node_repl/vm. Lệnh node trong PowerShell không khả dụng (binary cấu hình trong nvm không đọc được ở môi trường này); không tuyên bố đã chạy CLI thành công.
- Nội dung lệnh gốc được lưu ở check-original.cjs; kết quả trước/sau ở baseline-check.txt và check-result.txt.
- verify.cjs kiểm tra 150 dòng mỗi bảng, tập từ thiếu trước bổ sung, phủ đủ sau bổ sung, không thêm ngoài tập thiếu, không trùng hz/point, cấu trúc bài, chữ write, ví dụ mới và SHA-256 bảo toàn bài cũ/các file data khác. Kết quả ở verify-result.txt.
- Chạy lại từ thư mục gốc bằng: node codex/hsk-list/check-original.cjs và node codex/hsk-list/verify.cjs.
- Đã rà pinyin và Hán Việt từng mục mới; bảng rà ở pinyin-han-viet.tsv. Dùng biến điệu yìdiǎnr, yíxià, yìqǐ; 第一 giữ dìyī. Trợ từ 过 đọc guo, 着 đọc zhe; 谁 dùng biến thể chuẩn shéi. Hán Việt không phải cách đọc tiếng Trung hiện đại.
- HSK1 có đúng 39 mục thiếu, không thể chia thành các nhóm đều 10–12. Đã hỏi lựa chọn; khi chưa có phản hồi, dùng 10+10+10+9 để phủ đủ mà không thêm từ ngoài bảng hoặc lặp từ. Đây là ngoại lệ về kích thước bài, không phải đã đạt hoàn toàn yêu cầu 10–12.
- Lệnh gốc vẫn báo VD 他 / 她 ở hsk1-02: ví dụ cũ chỉ có 她 trong khi phép kiểm đòi ký tự đầu 他. Lỗi tồn tại trước chỉnh sửa. Không sửa vì yêu cầu giữ nguyên bài cũ; phần thêm mới không gây lỗi VD, WRITE, TRUNG TU hay TRUNG NP.
- Nguồn gốc XLS chính thức chưa tải trực tiếp được; dữ liệu 2012 đã đối chiếu qua các bản chép nêu trên. Không còn mục pinyin/Hán Việt mới nào đang đánh dấu chưa chắc, nhưng đây không thay thế duyệt giáo trình của giáo viên.

## Phạm vi
Chỉ thay đổi data/hsk1.js, data/hsk2.js (desc và nối cuối lessons) và tạo các tệp trong codex/hsk-list/. Không sửa sw.js, KE-HOACH.md, không triển khai website.
