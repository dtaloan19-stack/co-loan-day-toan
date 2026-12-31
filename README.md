# Cô Loan Dạy Toán — Landing Page Khóa Học Toán THPT (TP. Cần Thơ)

Landing Page giới thiệu năng lực giảng dạy, lộ trình chương trình Toán THPT (Lớp 10, 11, 12 theo CT GDPT 2018 & chuyên đề Casio) và đăng ký nhận Sổ tay công thức PDF của **Cô Dương Thị Ánh Loan** — Giáo viên Toán THPT hạng II, Trường THPT Bình Thủy, TP. Cần Thơ.

## Điểm nổi bật
- **UI/UX nhẹ nhàng, thanh lịch:** Bảng màu học thuật dịu mắt (Ivory, Slate-Navy, Mist Teal, Warm Apricot) kết hợp ký hiệu Toán học nổi nhẹ và thanh tiến độ đọc trang.
- **Hiệu ứng chuyển động mượt mà:** Scroll Reveal tuần tự, đếm số uy tín, chuyển tab lộ trình mượt, mô hình 4 bước tương tác (**Hiểu → Làm → Rèn → Tiến bộ**), accordion FAQ không giật và tự điền gói vào form.
- **Chuẩn Responsive 100%:** Hiển thị tối ưu từ di động (`360px+`) đến màn hình lớn (`1440px+`).

## Cấu trúc dự án
- `public/index.html`, `public/styles.css`, `public/script.js`: Giao diện và tương tác chính.
- `public/assets/`: Chân dung cô Loan (`instructor-portrait.jpg`, `loan-avatar.jpg`), ảnh bìa 9:16 (`demo-shorts-poster.jpg`), ảnh bộ học liệu Toán (`math-study-pack.jpg`).
- `vercel.json`: Cấu hình triển khai tĩnh lên Vercel (`outputDirectory: "public"`).
- `server.py` & `start.bat`: Chạy xem thử cục bộ không cần cài thêm thư viện.

## Chạy cục bộ
```bash
python server.py
```
Mở trình duyệt tại: `http://127.0.0.1:8791`

## Cập nhật thông tin trước khi công bố
Mở `public/script.js` và điền thông tin thật trong `SITE_CONFIG`:
- `hotlineDisplay`, `hotlineRaw`, `zaloPhone`: Số điện thoại & Zalo chính thức của cô Loan.
- `youtubeVideoId`: Mã ID video YouTube Shorts mẫu (ví dụ `abc123XYZ`) để phát trực tiếp trong khung điện thoại 9:16.
- `googleSheetWebhookUrl`: URL Google Apps Script Web App để lưu đăng ký tự động về Google Sheets.
