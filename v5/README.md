# V5.0.5 · V4.71 → V5

Modules 3 and 4 now include the complete English source. Vietnamese pages include a Vietnamese reading guide followed by the English lesson. Run npm ci, npm run build, python3 offline.py. Verify with python3 verify.py PATH_TO_V4_71_HTML (requires beautifulsoup4). Open Security-Notebook-V5.0.5-preview.html. 72 localized routes plus root.

## Historical notes

# Security Notebook V5.0.4 PoC — Modules 1, 2 and 8

Bản review chuyển Module 1–2 từ V4.71 lên baseline V5.0.3. Chưa chuyển Module 3–7, chưa thay bản V4.71 public. Hai ngôn ngữ dùng cùng tài nguyên hình vẽ tiếng Anh, đã tách khỏi HTML từng bài. Mỗi bài là một MDX có tuyến riêng. Module 8 giữ nội dung và lab V5.0.3.

## Xem ngay
Mở Security-Notebook-V5.0.4-preview.html trong Chrome/Edge/Safari có JavaScript. Đây là bản đóng gói ngoại tuyến; không cần máy chủ. Mở course map bằng burger trên điện thoại. Trình duyệt lưu ngôn ngữ nếu được phép.

Hoặc giải nén và chạy:
    python3 -m http.server 4321 --bind 127.0.0.1 --directory dist

Vào http://127.0.0.1:4321/. Bản web tách trang mới là bản để đo hiệu năng.

## Phát triển
Node 24 + npm:
    npm ci
    npm run dev
    npm run build
    python3 offline.py

- src/lessons/en và src/lessons/vi: MDX theo cùng ID, gồm intro, guide, overview1, s11–s16, overview2, s21–s28, overview8, s81–s85.
- src/catalog.ts: danh mục dùng chung. Module 3–7 hiện là pending, không phải liên kết hỏng.
- src/pages: bố cục, Course Map, chuyển ngôn ngữ.
- public/art: SVG và WebP gốc dùng chung. Không nhúng ảnh vào từng trang web. Các hình giữ tiếng Anh.
- src/labs và src/vi: lab Module 8 gốc.
- offline.py: tạo bản HTML độc lập dùng chung một bản sao cho mỗi ảnh; mở từng bài trong iframe. Không dùng HTML này để đo performance web.

## Kiểm thử
Sau khi build, chạy Python HTTP server cổng 8085, rồi node migration-test.mjs. Script kiểm tra 48 trang EN/VI ở 320/390/1280 px, hình ảnh, mobile menu và lab Module 8. Chạy node migration-offline-test.mjs để kiểm tra HTML ngoại tuyến. Các mẫu lệnh và output Terminal EN/VI của Module 2 được đối chiếu nguyên văn với V4.71.

Không tuyên bố điểm Lighthouse mới; chưa kiểm tra Safari/iPhone thật. Cần review bản dịch tiếng Việt trước khi merge. Các module 3–7 vẫn nằm trong notebook V4.71.
