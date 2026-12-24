# NiHao Việt 你好

**Learn Chinese from zero to HSK 6, made for Vietnamese speakers.** · *App học tiếng Trung cho người Việt.*

👉 **Try it / Dùng thử: https://nihao-viet.nguyenquang9989.workers.dev**

[English](#english) · [Tiếng Việt](#tiếng-việt)

![NiHao Việt](resources/anh/trang-chu.png)

## English

**NiHao Việt** is a Chinese-learning app for Vietnamese speakers, from zero to HSK 6. It has 539 lessons, 5,686 unique words with recorded audio, 106 lesson videos (all of HSK 1–4), stroke-order writing practice, speaking practice, quizzes, flashcard review and a dictionary of over 122,000 entries. Vocabulary includes Sino-Vietnamese readings, which help Vietnamese learners remember characters.

It is a static PWA in plain JavaScript, with an Android build through Capacitor. Progress stays on the learner's device and no account is needed.

Built with AI assistants: Claude (app, tools, lessons), Codex (lessons and cross-review) and Grok (four HSK 1 videos and part of the HSK 5 review).

**Run it locally** (static site, no build step):

```sh
git clone https://github.com/duynguyen1xxx-sketch/nihao-viet.git
cd nihao-viet
python -m http.server 5173
```

Then open http://localhost:5173. The repo includes the videos, so the download is about 500 MB.

## Tiếng Việt

**App học tiếng Trung cho người Việt, từ số 0 đến HSK 6.** Chạy trên trình duyệt, cài được lên điện thoại, không cần tài khoản.

### Có gì trong app

| Nội dung | Số lượng |
|---|---|
| Bài học | 539 |
| Từ vựng (không tính trùng) | 5.686 |
| Video bài giảng | 106 (đủ các bài HSK 1–4) |
| Mục từ điển để tra | hơn 122.000 |

**Lộ trình học**

| Phần | Số bài |
|---|---|
| Nhập môn: phát âm Pinyin | 8 |
| Nhập môn: cách viết chữ Hán | 5 |
| HSK 1 / 2 / 3 | 15 / 13 / 26 |
| HSK 4 / 5 / 6 | 52 / 120 / 214 |
| Từ vựng theo chủ đề | 60 |
| Câu giao tiếp cấp tốc | 8 |
| Tiếng Trung thực tế: đi làm, buôn bán | 10 |
| Nâng cao: thành ngữ, công việc | 8 |

**Tính năng**

- **Nghĩa tiếng Việt và âm Hán Việt** cho từ vựng, giúp người Việt nhớ chữ nhanh hơn.
- **Luyện viết** chữ Hán theo đúng thứ tự nét.
- **Luyện nói**: đọc vào micro, app so với câu mẫu (cần trình duyệt có nhận dạng giọng nói, như Chrome).
- **Nghe** phát âm thu sẵn cho toàn bộ từ vựng.
- **Ngữ pháp, hội thoại, bài kiểm tra** trong từng bài.
- **Ôn tập** bằng thẻ, điểm mỗi ngày, chuỗi ngày học và 21 huy hiệu.
- **Chữ giản thể hoặc phồn thể**, đổi trong mục *Của tôi*.
- **Học không cần mạng** với nội dung đã lưu trong máy (video cần mạng).
- **Tiến độ nằm trong máy người học**, có thể tải ra file để chuyển sang máy khác.

| Bài học có video | Điểm và huy hiệu |
|---|---|
| ![Bài học](resources/anh/bai-hoc.png) | ![Của tôi](resources/anh/cua-toi.png) |

### Chạy trên máy

App là web tĩnh, không cần build:

```sh
git clone https://github.com/duynguyen1xxx-sketch/nihao-viet.git
cd nihao-viet
python -m http.server 5173
```

Mở http://localhost:5173. Kho có kèm video nên tải về khoảng 500 MB.

**Đưa lên web (Cloudflare Workers):**

```sh
npm install
npm run build
npx wrangler deploy
```

**Bản Android (Capacitor):** cần JDK 21 và Android SDK. `build-apk.sh` đang ghi đường dẫn JDK của máy tác giả, sửa `JAVA_HOME` cho đúng máy bạn rồi chạy `npm run apk`.

### Cấu trúc

| Thư mục | Nội dung |
|---|---|
| `index.html`, `js/`, `css/` | Giao diện và logic, JavaScript thuần, không dùng framework |
| `data/` | Bài học, âm thanh từ vựng, nét chữ, từ điển |
| `assets/video/` | Video bài giảng |
| `android/` | Dự án Android |
| `tools/` | Công cụ dựng video, thu âm, làm từ điển |
| `codex/` | Tài liệu soạn bài và công cụ kiểm tra lỗi nội dung |

### Làm bằng cách nào

Dự án được làm cùng các trợ lý AI, theo ý tưởng và chỉ đạo của tác giả:

- **Claude** (Claude Code): viết app, công cụ, soạn và soát bài.
- **Codex**: soạn và soát chéo nội dung bài học.
- **Grok**: 4 video HSK 1 (bài 1, 2, 6, 7) và soát một phần nội dung HSK 5.

102 video còn lại dựng bằng code: Pillow vẽ hình, ffmpeg ghép. Lời Việt đọc bằng VieNeu-TTS, tiếng Trung bằng edge-tts.

Nội dung do AI soạn và soát chéo, vẫn có thể còn sai sót. Thấy lỗi, mời bạn báo ở mục [Issues](https://github.com/duynguyen1xxx-sketch/nihao-viet/issues).

### Nguồn dữ liệu

- Từ điển và bảng chữ phồn thể: [CC-CEDICT](https://cc-cedict.org) do MDBG duy trì, giấy phép [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Đã chuyển đổi định dạng.
- Thứ tự nét chữ: [Hanzi Writer](https://hanziwriter.org) và hanzi-writer-data.
