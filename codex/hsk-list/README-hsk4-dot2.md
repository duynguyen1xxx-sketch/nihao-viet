# Hoàn tất HSK4 — đợt 2

## Kết quả
- Đọc đúng 231 dòng con-lai-hsk4.txt trước bổ sung; đối chiếu lại toàn bộ vocab HSK, cả 231 đều còn thiếu.
- Bổ sung hsk4-32…hsk4-52: 21 bài × 11 từ = 231 từ. Không thêm từ ngoài danh sách.
- Danh sách chuẩn hsk4.txt được phủ 600/600 trên toàn lộ trình HSK, còn thiếu 0.
- Khóa hsk4 hiện có 52 bài / 583 mục vocab. 17 từ đã có ở các khóa HSK khác: 导游、得、等、反对、记者、教育、节约、浪费、冷静、民族、失望、压力、艺术、责任、知识、自信、尊重. Không thêm trùng theo quy tắc đối chiếu toàn lộ trình.
- Desc mới: Đủ toàn bộ 600 từ mới HSK 4 (chuẩn HSK 2.0) trong lộ trình HSK, với 52 bài về đời sống, học tập, công việc, du lịch, văn hóa và xã hội.
- con-lai-hsk4.txt đã rỗng; bản 231 từ trước khi soạn được giữ trong da-soan-hsk4-dot2.txt và baseline-hsk4-dot2.json. thieu-hsk4.txt vẫn là ảnh chụp 463 từ trước cả hai đợt.
- Giữ nguyên toàn bộ 31 bài trước đó, đặc biệt 垃圾桶 = lạp ngập dũng. Không đổi file data khác.

| ID | Tên bài | Từ |
|---|---|---:|
| hsk4-32 | Chuẩn bị cho học kỳ mới | 11 |
| hsk4-33 | Trình bày kết quả nghiên cứu | 11 |
| hsk4-34 | Câu lạc bộ đọc sách | 11 |
| hsk4-35 | Sau buổi diễn âm nhạc | 11 |
| hsk4-36 | Thi đấu cùng bạn | 11 |
| hsk4-37 | Nấu một bữa ăn vừa vị | 11 |
| hsk4-38 | Giữ nhà cửa gọn sạch | 11 |
| hsk4-39 | Chuyển đến căn phòng mới | 11 |
| hsk4-40 | Dạo quanh thành phố mới | 11 |
| hsk4-41 | Chuẩn bị hồ sơ đi nước ngoài | 11 |
| hsk4-42 | Gửi thư và nhận thông báo | 11 |
| hsk4-43 | Tính toán cho cửa hàng nhỏ | 11 |
| hsk4-44 | Giải quyết bất đồng với bạn | 11 |
| hsk4-45 | Đến thăm gia đình bạn | 11 |
| hsk4-46 | Cùng bàn cách làm | 11 |
| hsk4-47 | So sánh hai phương án | 11 |
| hsk4-48 | Thích nghi với nhịp sống mới | 11 |
| hsk4-49 | Giải thích thay đổi trong công việc | 11 |
| hsk4-50 | Ngày đầu ở nơi làm việc mới | 11 |
| hsk4-51 | Tìm cách thư giãn | 11 |
| hsk4-52 | Mừng cửa hàng khai trương | 11 |

## Chất lượng và đối chiếu
- Mỗi bài có goal, titleZh, 11 vocab với ví dụ mới, 2 điểm grammar × 2 ví dụ, 8 câu thoại có tên người Việt/Trung, 5–6 chữ đơn thuộc vocab, video null.
- Đã đọc tất cả point HSK1–6, loại các bản nháp lặp cách dạy V一V, so sánh 没有 và 先…再…, thay bằng các cấu trúc chưa có. Các từ nối đã dạy được thêm vocab và dùng trong câu, không tái dạy thành point.
- Các bổ ngữ phân biệt rõ cách dùng: 住 giữ vững, 干净 kết quả sạch, 下来 ghi/giữ thông tin, 下 sức chứa; khác các hướng di chuyển hoặc bổ ngữ đã có.
- Đã rà từng pinyin và Hán Việt; xem pinyin-han-viet-hsk4-dot2.tsv. Script chỉ đếm âm, việc rà thanh/nghĩa được làm riêng. Dùng âm nhẹ phù hợp các từ như shēngyi, shīfu, nuǎnhuo; 一/不 có biến điệu trong ví dụ.
- Sửa một chữ viết ngoài vocab (业 → 收), thay ví dụ 签证 vô tình trùng khóa cũ; không còn ví dụ vocab/câu thoại trùng nguyên văn với các khóa trước.
- Đối chiếu Hán Việt với [咱](https://hvdic.thivien.net/whv/咱) = cha, [赚](https://hvdic.thivien.net/whv/赚) = trám, [扔](https://hvdic.thivien.net/whv/扔) = nhưng, [脏](https://hvdic.thivien.net/whv/脏) nghĩa bẩn = tảng. Giữ nguyên lạp ngập dũng theo yêu cầu thống nhất app.
- Nguồn bảng 600 từ giữ nguyên từ đợt 1: [bản chuyển Hanban 2012](https://raw.githubusercontent.com/trevorld/Hanzi_Stats/master/data/HSK-2012-words.txt), không đổi bảng hoặc thêm từ ngoài chuẩn.

## Tự kiểm đã chạy
PowerShell vẫn không tìm thấy node (CommandNotFoundException). Chạy nguyên nội dung script bằng Node runtime/node_repl + vm, với cùng đối số và dữ liệu thật, không sửa codex/check-bai.js.

Lệnh tổng:

    node codex/hsk-list/check-original-hsk4.cjs

Kết quả:

    VD 他 / 她
    hsk4 52 bai 583 tu

VD là mục cũ 他 / 她 trong hsk1-02, ngoài phạm vi sửa. Không có TRUNG TU, TRUNG NP, WRITE hay VD mới.

Lệnh pinyin/Hán Việt/chữ viết (thêm hsk4-5 để bao phủ 50–52):

    node codex/check-bai.js hsk4-1 hsk4-2 hsk4-3 hsk4-4 hsk4-5

Kết quả:

    43 bai, 475 tu
    KHONG LOI

Tiền tố trên chọn bài 10–52, gồm 12 từ bài 10 và 463 từ bù hai đợt. Không bỏ qua hoặc lọc cảnh báo nào để đạt KHONG LOI.

Kiểm cấu trúc, đúng tập 231, phủ đủ 600, không thêm trùng và bảo toàn dữ liệu:

    node codex/hsk-list/verify-hsk4-dot2.cjs

    KHONG LOI: 21 bai moi / 231 tu; HSK4 52 bai / 583 muc; phu 600/600 tu tren lo trinh; con thieu 0.
    Giu nguyen 31 bai cu, lap ngap dung va moi file data khac.

verify-hsk4.cjs cũ chỉ dành cho ảnh chụp đợt 1, không áp dụng sau đợt 2. Dùng verify-hsk4-dot2.cjs để kiểm trạng thái hoàn tất.

Không còn từ thiếu hoặc lỗi chưa xử lý trong phần bổ sung. Chưa triển khai lên web; chỉ cập nhật dữ liệu trong phạm vi được giao.
