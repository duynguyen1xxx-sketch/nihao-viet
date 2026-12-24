# NiHao Việt – Học tiếng Trung từ số 0

Tên trên kho ứng dụng: **NiHao Việt: Học tiếng Trung HSK**
Từ khóa: học tiếng Trung, tiếng Hoa, HSK 1-6, viết chữ Hán, pinyin, giao tiếp.

## Chia việc
| Phần | Ai làm |
|---|---|
| Khung app (giao diện, điều hướng, tiến độ, quiz, luyện viết, phát âm) | Claude |
| Khóa Phát âm (pinyin, thanh điệu), Nét cơ bản, HSK1 (10 bài) | Claude |
| HSK2, HSK3, HSK4, Nâng cao (thành ngữ, thương mại) | Codex |
| Icon app | Codex (image_gen) |
| Video minh họa từng bài (sau, tốn hạn mức) | Codex vẽ ảnh mốc → Grok làm video |
| Duyệt chéo nội dung | Claude soát bài Codex viết |

## Chạy thử
- Nhanh nhất: mở `index.html` bằng Chrome hoặc Edge (cần mạng để tải dữ liệu nét chữ).
- Đủ tính năng (cài lên màn hình, học offline): chạy `python -m http.server 5173` trong thư mục này rồi mở http://localhost:5173.
- Giọng đọc dùng giọng tiếng Trung có sẵn của trình duyệt: Edge có giọng Xiaoxiao (rất chuẩn), Chrome có giọng Google.
- Đưa cho người khác dùng: đẩy cả thư mục lên Netlify, Vercel hoặc GitHub Pages (miễn phí). Mở link trên điện thoại → "Thêm vào màn hình chính".

## Hiện có (17/12/2026, lần 2)
- 12 khóa, 330 bài, 3763 từ/câu; HSK1–5 đã đủ danh sách từ chuẩn HSK 2.0 (HSK5 bù 1216 từ, hsk5-11..120, xong 17/12/2026; claude-3a/3b.json chưa được Codex soát chéo vì hết credit). Cách làm: codex/brief-hsk5-phan.txt, chia từ ở codex/hsk5-parts/ds-*.tsv, soát/gộp bằng node codex/hsk5-parts/gop.js [--ghi], từ còn lại ở con-lai.txt (Codex bù 17/12/2026, danh sách chuẩn và phần thiếu ở codex/hsk-list/, soát bằng `node codex/check-bai.js <tiền tố id>`) (có khóa "Từ vựng theo chủ đề" 60 bài × 15 từ, file data/chude1–6.js; tra từ đã có bằng `node codex/co-chua.js 词…`, soát bằng `node codex/check-chude.js`, thêm bài bằng window.ZH.addTopic), 199 điểm ngữ pháp, 577 câu hội thoại, 407 chữ luyện viết (cập nhật sau khi làm dày HSK2–4).
- Phát âm (6 bài, có bài âm khó zh/ch/sh/r · z/c/s · j/q/x và bảng ghép vần 22 phụ âm), Cách viết (3), HSK1 (10), Câu giao tiếp cấp tốc (8), Tiếng Trung thực tế (10), HSK2–6 (50), Nâng cao (8).
- Luyện viết từng nét (Hanzi Writer), luyện nói (micro, chấm từng chữ, cần Chrome/Edge và mạng), thẻ ôn tập lặp lại ngắt quãng, tra từ, chuỗi ngày học.
- Kiểm tra 10 câu/bài trộn 8 dạng: chọn nghĩa, chọn chữ, chọn pinyin, nghe chọn từ, điền từ, sắp xếp câu, nghe câu chọn nghĩa, nối từ.
- Sửa nội dung xong thì đổi `VER` trong `sw.js` để máy người dùng tải bản mới.
- HSK2–4 đã làm dày: 12 từ, 3 điểm ngữ pháp, 8 câu thoại mỗi bài; HSK4 lên 10 bài. Lộ trình HSK1→6 không còn điểm ngữ pháp dạy lặp (bản sao lưu cũ ở `codex/*.bak.js`, script sửa ở `codex/fix-nguphap.js`).
- Video: có 4 (hsk1-01, 02, 06, 07; 15s, Grok, `assets/video/`, kịch bản ở `video/hsk1-01.json`; làm bài khác: chép file json, sửa thoại, chạy `python grok_long.py <json> --frames-only` rồi bỏ cờ).
- Đánh giá còn thiếu: video mới có 4 bài; HSK theo chuẩn 2.0, chưa theo HSK 3.0 (9 cấp).
- Lưu ý 17/12/2026: gói Codex (ChatGPT Team) báo hết credit giữa chừng.

## Việc tiếp theo
- Video minh họa hội thoại: Codex vẽ cảnh → Grok làm video → gắn vào trường `video` của bài (tốn hạn mức Grok, hỏi trước).
- Thêm HSK5–6, bài nghe dài, luyện nói (ghi âm so giọng).
- Giọng đọc thật (ElevenLabs) cho hội thoại, nếu dùng thương mại phải nâng gói.

## Cấu trúc
```
index.html          giao diện chính (mở trực tiếp hoặc qua server tĩnh)
css/app.css
js/app.js           điều hướng, các màn hình
data/*.js           mỗi cấp độ một file, khai báo vào window.ZH.levels
manifest.webmanifest, sw.js   cài lên điện thoại, chạy offline
```

## Khuôn dữ liệu bài học (data/<id>.js)
```js
(window.ZH = window.ZH || { levels: [] }).levels.push({
  id: "hsk2", order: 3, title: "HSK 2 – Sơ cấp", desc: "...", color: "#1890D8",
  lessons: [{
    id: "hsk2-01", title: "Tên bài tiếng Việt", titleZh: "中文标题",
    goal: "Học xong bài này bạn ...",
    video: null,                      // sau này: "media/hsk2-01.mp4"
    vocab: [{ hz: "你好", py: "nǐ hǎo", vi: "xin chào", hv: "nhĩ hảo", ex: { zh: "...", py: "...", vi: "..." } }],
    grammar: [{ point: "A 是 B", explain: "giải thích tiếng Việt", examples: [{ zh, py, vi }] }],
    dialogue: [{ who: "A", zh: "...", py: "...", vi: "..." }],
    write: ["你", "好"]               // chữ luyện viết trong bài (chữ đơn, giản thể)
  }]
});
```
Quy tắc: chữ giản thể, pinyin có dấu thanh (không dùng số), `hv` = âm Hán Việt, mỗi bài 8–12 từ, 2–3 điểm ngữ pháp, 1 hội thoại 4–8 câu.

## Bản web trên mạng (Cloudflare Workers, miễn phí)
- Địa chỉ: https://nihao-viet.nguyenquang9989.workers.dev (trang chính sách: /privacy)
- Cập nhật sau mỗi lần sửa app: `sh build-web.sh && npx wrangler deploy` (cấu hình ở `wrangler.jsonc`, CHỈ đăng thư mục `www/`).
- Lưu ý: không chạy `wrangler pages ...` hay `wrangler deploy` khi thiếu `wrangler.jsonc` – nó tự đăng cả thư mục dự án (đã xảy ra 17/12/2026, đã đăng đè; bản cũ chỉ còn trong lịch sử phiên bản, không ai mở được trừ khi bấm "rollback").
