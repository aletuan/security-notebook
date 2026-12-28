# Security Notebook V5 · Module 8

Bản thử riêng cho phần tổng quan và bài 8.1–8.5. Giữ nguyên bản 4.71 để đối chiếu. Không cần backend.

## Xem trên máy

Mở Module-8-V5-preview.html bằng trình duyệt có JavaScript. Bản này đóng gói cả hai ngôn ngữ để dùng ngoại tuyến. Kết quả đo hiệu năng chỉ áp dụng cho bản web tách trang.

Nếu đã có Python 3, chạy lệnh sau trong thư mục đã giải nén. Mở http://127.0.0.1:4321/ và chọn ngôn ngữ ở góc phải. Có thể vào thẳng /vi/s81/ hoặc /en/s81/.

    python3 -m http.server 4321 --bind 127.0.0.1 --directory dist

## Phát triển

Dùng Node 24 và npm. Chạy lần lượt

    npm ci
    npm run dev

Sau khi sửa, tạo lại trang và bản ngoại tuyến

    npm run build
    python3 offline.py

- src/lessons/en và src/lessons/vi lưu MDX theo cùng ID. Duy trì cùng ID cho lab và điều hướng. Bản dịch cập nhật thủ công.
- src/pages chứa bố cục dùng chung, điều hướng và lựa chọn ngôn ngữ. Trình duyệt lưu lựa chọn nếu được phép. Khi đổi ngôn ngữ, trang tương ứng mở lại với trạng thái lab ban đầu.
- public/art chứa hình SVG chung. Biểu đồ tương tác dùng src/components/chart.svg. Giữ chữ bên trong hình bằng tiếng Anh.
- src/labs và src/vi chứa mã lab tiếng Anh và tiếng Việt. PoC còn lặp logic giữa hai bản. Khi thay đổi hành vi cần kiểm thử cả hai.
- dist chứa website đã build để chạy ở thư mục gốc của máy chủ. Nếu triển khai dưới đường dẫn con, cần cấu hình đường dẫn cơ sở cho tài nguyên và liên kết trước.

## Kiểm thử

Trên Linux x64 với Python 3 và Node 24, chạy npm test sau khi build. Script dùng Chromium headless, cổng 8085 và hai độ rộng 390, 1280. Chạy node offline-test.mjs sau khi xuất HTML để thử chuyển trang, đổi ngôn ngữ và thanh trượt.

Để đo lại bằng Lighthouse, đặt bản 4.71 gốc vào dist/baseline.html tạm thời, chạy máy chủ cục bộ tại cổng 8086 thay vì 4321, rồi chạy node bench.mjs. Xóa bản tham chiếu sau khi đo. Không dùng điểm Lighthouse của máy thử để dự đoán tốc độ trên thiết bị thật.

## Kết quả thử nghiệm

Lighthouse di động mô phỏng trên máy chủ Python nội bộ, không nén HTTP. Các lần đo sau khi sửa SVG.

| Trang | Performance | Dữ liệu truyền | LCP mô phỏng |
|---|---|---|---|
| 4.71 nguyên cuốn | 25 | 8.318.878 byte | 41,3 giây |
| 8.1 EN | 71, 94, 100 | 16.420 byte | 0,8 giây |
| 8.1 VI | 95 | 17.519 byte | 0,8 giây |

LCP là thời gian hiển thị phần tử nội dung lớn nhất trong vùng nhìn thấy. Mỗi trang chỉ tải tài nguyên cần khi mở. Bản gốc chứa cả cuốn, nên đây là so sánh chi phí mở ban đầu. Chưa chứng minh được mức 95 ổn định. Chưa thử Safari trên iPhone thật.
