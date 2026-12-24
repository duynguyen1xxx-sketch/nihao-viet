# Việc đang làm dở

## Đã xong 18/12/2026 (bản web v20, APK 1.1)
- Bài số đếm `hsk1-03b` (tools/bai-so-dem.js); Phát âm thêm pa-07 cặp thanh, pa-08 儿化, quy tắc iu/ui/un, dấu nháy, weng, thanh 3 nửa (tools/bai-phat-am.js); Cách viết thêm 6 nét ghép, 32 bộ thủ, net-04 cấu trúc chữ, net-05 mẹo Hán Việt (tools/bai-net-chu.js). Bản cũ ở codex/bak-hsk-bu/.
- Tra từ có từ điển CC-CEDICT (122.362 mục, data/tudien/cedict.txt, tạo bằng tools/lam-tudien.js), nghĩa tiếng Anh, Hán Việt ghép từ chữ đã có trong bài; ghi nguồn ở privacy.html.
- Hạn chế còn lại: chữ ngoài 2.082 chữ trong bài thì nét chữ tải từ mạng (offline không xem được).

## Việc chờ khác
- Codex soát chéo 19 bài HSK5 đợt 3 của Claude: xem `codex/hsk5-parts/VIEC-CHO-CODEX.txt` (chờ Codex có credit).
- Còn tồn: đổi địa chỉ web, email liên hệ trang quyền riêng tư, âm Hán Việt của 脏.

## Thêm (người dùng nhắc 17/12/2026, chưa chốt làm)
- **HSK6 XONG (19/12):** 214 bài, 2425 từ (đủ danh sách HSK 6, con-lai 0). Đợt 6 = 34 bài (Claude 17 + Codex 17), đã soát chéo hai chiều, gộp, check-bai KHONG LOI, thử trên trình duyệt OK. Sao lưu: codex/bak-hsk-bu/hsk6.truoc-dot6.js. sw nihao-v28, APK 1.9 versionCode 10 — đã tăng trong code; ĐÃ deploy 19/12 và đã build APK ban-build/NiHaoViet-thu.apk (40,7 MB). Công cụ tra điểm ngữ pháp đã có: codex/hsk6-parts/np-co.js (ngu-phap-da-co.txt đã cũ).
- **Grok soát HSK5 claude-3a/3b (19/12): XONG.** 3a sửa 10/10 mục, 3b sửa 6/9 (bỏ: 武术 võ thuật giữ nguyên, 挣 = tranh đúng, 多伟大 hợp lệ). Sao lưu codex/bak-hsk-bu/hsk5.truoc-grok3a.js, truoc-grok3b.js. HSK5 check-bai KHONG LOI.
- **Nhóm 1 đánh giá app (19/12), đã làm, đã deploy v28 19/12:** trang "Của tôi" (#/me, tab thứ 5): điểm (S.xp, S.xpDay), mục tiêu ngày, 21 huy hiệu, cài đặt tốc độ đọc, phồn thể (data/phonthe.js từ tools/phon-the.js, đổi chữ trên màn hình bằng MutationObserver, luyện viết giữ giản thể), xuất/nhập tiến độ (file json hoặc mã dán). Tiếng thu sẵn: tools/thu-am.py -> data/am/<fnv1a>.mp3 + data/am/ds.js (khoảng 5.700 từ, 3 KB/từ); app.js say() dùng file nếu có, không có thì dùng giọng máy. Còn lại: nhắc học hằng ngày trên APK (cần plugin @capacitor/local-notifications, phải hỏi người dùng trước khi cài); thu tiếng câu ví dụ, hội thoại (cần R2 vì quá 20.000 file).
- **Video HSK1–4 (21/12): XONG, giọng Việt VieNeu.** Lời Việt đọc bằng VieNeu chạy trên máy (tools/vieneu-doc.py, mô hình chép ở G:/Nhatviet/Repo/vi-tts/model-onnx + model-codec); từ vựng Trung lấy data/am. Mỗi bài ~2–3 phút. Dựng cả cấp: sh tools/video-cap.sh hsk3 (bỏ qua bài đã có). Gắn vào app: node tools/gan-video.js hsk3 (chép sang assets/video, điền trường video; giữ video Grok hsk1-01,02,06,07). Đã deploy v32: HSK1 15/15 (4 Grok + 11 VieNeu), HSK2 13, HSK3 26, HSK4 52; assets/video 435 MB. APK 1.9 không thấy video mới (dữ liệu bài nằm trong APK) → cần build APK 1.10. Sửa sw.js: cài bản mới tải file bằng cache:reload, có bản mới thì tự tải lại trang.
  - Cách làm mỗi đợt N: Claude viết claude-src-Na.js / Nb.js (ra tam/claude-Na.json, nối thành claude-N.json) từ dotN-claude.tsv; Codex viết codex-N.json từ dotN-codex.tsv theo codex/brief-hsk6-phan.txt (giao qua codex_hop "say nihao-hsk5"; đợi xong lượt trước mới giao lượt sau, kẻo lỗi "active writer").
  - Soát chéo: Codex ghi review-claude-N.txt (theo VIEC-CHO-CODEX-1.txt, đổi số), Claude soát codex-N.json. Sửa xong: node codex/hsk6-parts/gop.js (KHONG LOI) → sao lưu data/hsk6.js vào codex/bak-hsk-bu → gop.js --ghi → check-bai hsk6- → thử trên http://127.0.0.1:5173 (localhost bị sw giữ file cũ) → tăng sw + versionCode → deploy + npm run apk.
  - gop.js --ghi tự dời claude-N.json / codex-N.json vào da-gop/. File tạm 1a/1b để trong tam/ (gop.js đọc mọi .json ở thư mục gốc).
  - Lưu ý build APK: npm run apk có lần không đồng bộ nội dung mới (APK ra bản cũ); kiểm tra output-metadata.json có versionCode mới, nếu không thì chạy tay: npx cap sync android rồi gradlew assembleDebug.
  - Đợt 2 Codex bắt 14 lỗi (法人 ≠ người đại diện, 轮船靠岸 không phải 登陆, 一流 ghi yìliú, giải thích ngữ pháp đừng dùng 'luôn/bắt buộc').
  - Đợt 1 Codex bắt 18 lỗi của Claude (Hán Việt 泌 = bí, 何以见得 đọc jiàndé, 不 trước thanh 4 ghi bú, dịch 充实/反面教材). Nhớ khi viết đợt sau.
- **HSK 3.0** (9 cấp, khoảng 11.000 từ): chưa có. Chỉ tính sau khi xong HSK6.
- **Tra từ:** hiện chỉ tìm trong 3763 từ có trong bài. Hướng mở rộng:
  - kho từ lớn hơn, ví dụ CC-CEDICT (giấy phép CC BY-SA, nghĩa tiếng Anh; nghĩa tiếng Việt phải tự dịch hoặc soát);
  - tra theo từng chữ: âm Hán Việt, bộ thủ, thứ tự nét (hanzi-writer-data có sẵn 9580 chữ);
  - viết tay để tra; tra từ có chứa chữ đang xem.
  - Cần hỏi người dùng làm mức nào.

## Đối chiếu từ điển (17/12/2026, đã làm)
- Đã tải CC-CEDICT vào `tudien/goc/` (CC BY-SA 4.0: dùng thì phải ghi nguồn MDBG/CC-CEDICT, phần dịch dựa trên nó cũng phải cùng giấy phép).
- Script: `node tools/doi-chieu-tudien.js`. Kết quả: CC-CEDICT 121.819 từ (khoảng 20 nghìn tên riêng, 8 nghìn biến thể); app có 3.275 từ khác nhau, 99,3% có trong CC-CEDICT. 23 từ app không có là cụm ghép đời thường (换衣服, 踢足球…), danh sách ở `tudien/app-khong-co-trong-cedict.txt`.
- Chưa có bảng tần suất nên chưa xếp được từ nào thiếu mà hay dùng nhất.

## Từ điển: việc tiếp theo
5. Về sau: dịch dần khoảng 10 nghìn từ phổ biến sang tiếng Việt (Claude và Codex chia phần). Cần bảng tần suất (ví dụ SUBTLEX-CH, phải hỏi trước khi tải) và bảng Hán Việt cho khoảng 8 nghìn chữ (tìm nguồn có giấy phép dùng được).
