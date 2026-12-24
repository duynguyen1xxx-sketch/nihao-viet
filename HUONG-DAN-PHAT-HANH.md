# Đưa NiHao Việt lên CH Play và App Store

App hiện là web app (PWA): HTML/JS, chạy offline. Muốn có trên 2 chợ ứng dụng thì phải **đóng gói** nó thành app Android và app iOS. Cách khuyên dùng: **Capacitor**. Một bộ mã cho cả 2 nền tảng, toàn bộ bài học và video nằm luôn trong app nên mở không cần mạng.

---

## 0. Chuẩn bị chung (làm 1 lần)

| Việc | Ghi chú |
|---|---|
| Tên hiển thị | **NiHao Việt – Học tiếng Trung HSK** (≤ 30 ký tự trên App Store) |
| Mã app (bundle id) | ví dụ `vn.nihaoviet.app`. Đặt 1 lần, **không đổi được** về sau |
| Icon | đã có `assets/icon-1024.png` (1024×1024, không trong suốt cho iOS) |
| Ảnh chụp màn hình | điện thoại 6–8 ảnh: trang chủ, bài học, luyện viết, bài tập, video |
| Chính sách quyền riêng tư | **bắt buộc cả 2 chợ**, cần 1 đường link công khai. App dùng micro (luyện nói) nên phải nói rõ: giọng nói chỉ dùng để chấm phát âm, không lưu, không gửi cho bên thứ ba |
| Trang web cho app | đưa thư mục ZHEZ lên GitHub Pages / Netlify / Vercel (miễn phí, có HTTPS). Dùng làm bản web và chứa trang chính sách |

### Trạng thái (17/12/2026): app Android đã dựng xong, chỉ còn build
Đã làm:
- Hanzi Writer nằm trong app (`js/vendor/`), nét của 2066 chữ có trong bài nằm ở `data/hanzi/` (5,3 MB). Luyện viết chạy không cần mạng. Thêm bài mới thì chạy `node tools/gom-net-chu.js`.
- `js/native.js`: trong app, giọng đọc dùng plugin `@capacitor-community/text-to-speech`, luyện nói dùng `@capacitor-community/speech-recognition`. Trên web file này không làm gì.
- Trong app không đăng ký service worker.
- Dự án Capacitor 8 (`capacitor.config.json`, thư mục `android/`), mã app `vn.nihaoviet.app`, quyền micro, icon và màn hình chờ đã sinh từ `assets/icon-1024.png`.

Luyện nói trong app cần máy có dịch vụ nhận giọng của Google, và cần mạng.

---

## 1. Cập nhật nội dung vào app

Mỗi khi sửa bài hay giao diện, chạy:

```powershell
npm run app
```

(Lệnh này đóng gói thư mục `www/` rồi chép vào `android/`.)

Máy này đã có JDK 21 và Android SDK ở `C:/Users/WINDOWS/AndroidDev`. Build bản thử (APK, cài thẳng vào điện thoại):

```powershell
npm run apk
```

File ra ở `ban-build/NiHaoViet-thu.apk`. Chép vào điện thoại và mở để cài (cho phép "cài từ nguồn không xác định").

iOS: phải làm trên Mac, chạy `npx cap add ios` (xem mục 3).

---

## 2. CH Play (Google Play)

**Chi phí:** 25 USD trả 1 lần. Trả bằng thẻ Visa/Master quốc tế.

1. **Tạo tài khoản** ở play.google.com/console.
   - Chọn *Cá nhân* hoặc *Tổ chức*. Tổ chức cần số D-U-N-S, đăng ký miễn phí nhưng mất 1–4 tuần.
   - Xác minh danh tính bằng CCCD/hộ chiếu, và xác minh số điện thoại.
2. **Build file AAB:**
   - Cài Android Studio.
   - Chạy `npx cap open android`.
   - Vào *Build › Generate Signed Bundle / APK › Android App Bundle*.
   - Tạo **keystore** (file khóa ký app). **Cất kỹ file keystore và mật khẩu**: mất là không cập nhật được app. Nên bật *Play App Signing* để Google giữ hộ khóa chính.
3. **Tạo app trong Console**, rồi điền:
   - Mô tả ngắn (80 ký tự) và mô tả dài
   - Icon 512×512, ảnh bìa 1024×500, ảnh chụp màn hình
   - Link chính sách quyền riêng tư
   - Bảng **An toàn dữ liệu** (Data safety): khai micro, không thu thập dữ liệu cá nhân, tiến độ học lưu trên máy
   - **Xếp hạng nội dung** (bảng câu hỏi IARC): app giáo dục, ra mức "Mọi lứa tuổi"
   - Đối tượng mục tiêu: chọn 13+ cho gọn. Nếu chọn cả trẻ em thì phải theo chính sách Gia đình
4. **Bắt buộc với tài khoản cá nhân mới:**
   - Phải chạy **thử nghiệm kín** (Closed testing) với **ít nhất 12 người thử, liên tục 14 ngày**, rồi mới được xin phát hành chính thức.
   - Gom 12 tài khoản Gmail của bạn bè, người thân, đồng nghiệp và mời họ cài thử.
5. **Gửi duyệt bản Production:**
   - Google duyệt thường vài giờ đến 7 ngày.
   - Để người ta dễ tìm thấy app: từ khóa *học tiếng Trung, HSK, tiếng Hoa, 汉语* nên có trong tên và mô tả.

---

## 3. App Store (iPhone)

**Chi phí:** 99 USD/năm (Apple Developer Program).

**Bắt buộc phải có máy Mac** chạy Xcode. Nếu không có Mac thì có 2 cách:
- Thuê Mac trên mạng (MacinCloud…).
- Dùng dịch vụ build trên mạng như Ionic Appflow, Codemagic (có gói miễn phí).

1. **Đăng ký** ở developer.apple.com bằng Apple ID (bật xác thực 2 lớp).
   - Cá nhân: duyệt 1–2 ngày.
   - Công ty: cần D-U-N-S.
2. **Trên Mac:**
   - Chạy `npx cap add ios`, rồi `npx cap open ios`.
   - Trong Xcode:
     - chọn Team
     - đặt Bundle ID
     - thêm dòng giải thích quyền micro `NSMicrophoneUsageDescription`: "Dùng micro để chấm phát âm khi luyện nói"
     - nếu dùng plugin nhận giọng thì thêm cả `NSSpeechRecognitionUsageDescription`
3. **Đưa bản build lên:**
   - Trong Xcode: *Product › Archive › Distribute App › App Store Connect*.
   - Thử trước bằng **TestFlight** trên iPhone thật.
4. **Điền thông tin trong App Store Connect** (appstoreconnect.apple.com):
   - Tên, phụ đề (30 ký tự), từ khóa (100 ký tự), mô tả
   - Ảnh chụp màn hình iPhone 6.9" (1320×2868 hoặc 1290×2796)
   - Link chính sách quyền riêng tư
   - Nhãn quyền riêng tư (App Privacy): "Không thu thập dữ liệu" nếu đúng là vậy
   - Xếp hạng tuổi: 4+
   - Mã hóa xuất khẩu: chọn "không dùng mã hóa riêng"
5. **Gửi duyệt:**
   - Apple duyệt thường 1–3 ngày.
   - **Rủi ro hay gặp: Guideline 4.2** (app chỉ là "trang web bọc lại"). NiHao Việt có lợi thế: chạy offline, có luyện viết nét chữ, chấm phát âm, ôn tập ngắt quãng, video. Trong phần ghi chú gửi người duyệt, nói rõ các tính năng này.

---

## 4. Thứ tự khuyên làm

1. Đưa bản web lên mạng (miễn phí), viết trang chính sách quyền riêng tư.
2. ~~Làm 3 sửa nhỏ ở mục 0~~ (đã xong). Build APK thử và cài lên vài điện thoại.
3. Mở tài khoản Google Play, bắt đầu **14 ngày thử kín** sớm nhất có thể (đây là khâu lâu nhất).
4. Song song: đăng ký Apple Developer, build trên Mac hoặc dịch vụ build trên mạng, thử TestFlight.
5. Phát hành chính thức cả hai.

## 5. Chi phí tóm tắt
- Google Play: 25 USD (1 lần)
- Apple: 99 USD/năm
- Tên miền riêng (không bắt buộc): khoảng 250–400 nghìn đồng/năm
- Mac: nếu không có thì thuê khoảng 25–30 USD/tháng, hoặc dùng gói miễn phí của dịch vụ build
