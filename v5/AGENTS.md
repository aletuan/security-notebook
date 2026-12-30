# Security Notebook • Nhật ký quyết định cho agent

Đọc trước khi chỉnh sửa V5. Ghi thêm ngày, phiên bản, phạm vi, quyết định, lý do và cách kiểm tra khi có thay đổi đã được duyệt. Nếu quyết định mới thay thế quyết định cũ, dẫn lại mục cũ và nêu lý do. Phân biệt đề xuất với tính năng đã triển khai.

## 2026-12-30 • V5.0.18 • Định dạng văn bản kỹ thuật

Áp dụng cho bài học tiếng Việt và tiếng Anh, trên web, GitHub Pages và bản HTML ngoại tuyến. Mục đích là giúp người mới nhận ra từng loại dữ liệu khi đọc trên điện thoại.

| Thành phần | Quyết định | Lý do và lỗi cần tránh |
| --- | --- | --- |
| Tên miền, URL | Chữ teal đậm trên nền mint. Giữ nguyên chữ hoa, dấu chấm nội bộ, đường dẫn và cổng trong URL. | Người đọc cần nhận ra cả địa chỉ. Dấu chấm kết câu phải nằm ngoài nền màu. |
| Địa chỉ IP, cổng | Chữ xanh đậm trên nền xanh nhạt. Giữ IPv4 trên một dòng. Cho phép URL dài và IPv6 xuống dòng. | Dễ đối chiếu các địa chỉ. Tránh biến ngày tháng, số tiền, mã HTTP hoặc mã nhóm thành cổng. |
| Tên giao thức | Dùng chữ đậm cùng họ chữ với đoạn văn, ví dụ DNS, HTTPS và TCP. | Giảm số mảng màu khi nhiều giao thức xuất hiện trong một câu. |
| Lệnh Terminal | Dùng nền tối cho lệnh thực hành. Dành dòng riêng cho lệnh tra cứu DNS. Giữ lệnh ngắn trong dòng khi câu văn giải thích lệnh. | Tránh làm người đọc nhầm tham số, tên tệp hay kết quả trả về với lệnh cần nhập. Giữ nguyên khối Terminal gốc, kể cả khoảng trắng, ký hiệu nhắc và màu. |
| Phím tắt | Hiển thị từng phím bằng thẻ `kbd`, giữ dấu cộng ở giữa. | Phân biệt phím Command với tên ứng dụng Command Prompt và phím Enter với động từ tiếng Anh. |
| Liên kết | Giữ nguyên đích và trạng thái liên kết. Chỉ gạch chân địa chỉ có liên kết thật. | Địa chỉ minh họa có thể là tên miền giả định. Không tự biến ví dụ thành liên kết. |

### Khi sửa hoặc mở rộng

- Quy tắc nhận dạng ở `scripts/technical-text.mjs`. Bước dựng trang trong `scripts/project-paths.mjs` áp dụng quy tắc trên các nút văn bản trong bài. Kiểu hiển thị nằm trong `src/base.css`. Giữ một bộ quy tắc chung cho cả hai ngôn ngữ.
- Nếu bổ sung hậu tố tên miền, giao thức hoặc lệnh mới, kiểm tra ngữ cảnh ở cả hai bản và thêm ví dụ đúng, ví dụ dễ nhận nhầm vào `scripts/test-technical-text.mjs`. Tránh thay thế trực tiếp trên toàn chuỗi HTML vì có thể sửa cả href, mã lệnh và dữ liệu bài thực hành.
- Với yêu cầu chỉ đổi giao diện, giữ nguyên văn bản, thứ tự, liên kết, hình vẽ, cấu trúc bài và điều hướng. Bố cục điều hướng cuối bài là đề xuất riêng, ngoài phạm vi V5.0.18.

### Kiểm tra trước khi đưa thay đổi lên GitHub

1. Chạy các lệnh từ thư mục `v5`. Nếu chỉ sửa trình bày, lưu bản `dist` sạch của phiên bản trước bên ngoài thư mục dựng trang.
2. Chạy `npm run build`, sau đó `node scripts/test-technical-text.mjs`. Truyền thêm đường dẫn thư mục dist cũ để so sánh HTML từng bài sau khi loại bỏ thẻ định dạng. Khi thay đổi số bài có chủ đích, cập nhật số trang dự kiến trong kiểm thử.
3. Chạy `python3 offline.py`, `node migration-offline-test.mjs`, `npm run build:pages` và `npm run test:pages`. Với máy chủ cục bộ phục vụ dist trên cổng 8085, chạy `node migration-test.mjs` để kiểm tra bố cục và tương tác.
4. Xem bài 2.1 và 2.3 ở cả hai ngôn ngữ. Kiểm tra địa chỉ cạnh dấu câu, URL có cổng, phím tắt, lệnh và khả năng đọc trên màn hình hẹp. Kiểm tra thêm bài có Terminal và bài lab tương tác.
5. Xác nhận commit trên đúng nhánh và theo dõi Actions khi được yêu cầu push. Workflow hiện tại chạy CI khi push lên main. Chỉ xác nhận xuất bản khi bước deploy thực sự thành công và đã kiểm tra trang công khai.

## 2026-12-30 • V5.0.17 • Ví dụ trong Module 1

Bài 1.2–1.6 dùng nhật ký giấy, nhật ký trực tuyến và ngân hàng để người học theo dõi cùng một câu chuyện qua nhiều khái niệm. Khi chỉnh ví dụ, đối chiếu cả câu hỏi, đáp án, sơ đồ, mô tả ảnh và hai ngôn ngữ để tránh sót tình huống cũ. Giữ mạch chuyển từ nhật ký giấy sang trực tuyến ở bài 1.4.
