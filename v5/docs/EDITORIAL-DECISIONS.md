# Security Notebook · Lịch sử quyết định biên tập

**Tài liệu lịch sử.** Từ V5.0.35, dùng [AGENTS.md](../AGENTS.md) cho quy tắc hiện hành và [SCENARIOS.md](SCENARIOS.md) cho dữ kiện ví dụ. Các bản ghi cũ bên dưới được giữ nguyên, kể cả số bài cũ và quy tắc đã được thay thế. Không dùng một quyết định cũ để ghi đè quy tắc hiện hành.

## 2027-01-02 • V6.2.7 • Đọc phép tính trên điện thoại

Bài 9.3 tách phép tính N1 và N2. N2 dùng hai trọng số 1 và ngưỡng 2, tương đương điều kiện cũ. Đưa trọng số lên mũi tên và trình bày đóng góp của từng nhánh theo hàng để tránh tách dấu nhân khỏi số. Kiểm tra bảng, vector và hai phép tính trước và sau khi học bằng checkGallery trên web và bản ngoại tuyến.

## 2027-01-02 • V6.2.6 • Trọng số trong bài 9.3

Dùng trọng số 2 và 1 ở N1 để phân biệt giá trị đầu vào với mức đóng góp. Ngưỡng 3 giữ nguyên yêu cầu cả hai dấu hiệu cùng xuất hiện. Mô phỏng so sánh cùng một phút trước và sau khi thay đổi riêng trọng số N1 → N3. Kiểm tra các tổ hợp dấu hiệu, mốc 8 và 9, lần báo nhầm, nhánh N2 và thao tác làm lại ở cả hai ngôn ngữ.

## 2027-01-02 • V6.2.5 • Vector đầu vào và N1

Điều chỉnh riêng 9.3 so với V6.1.0 để nối với 10.3. Giữ bốn bước. Phép tính N1 lấy dữ liệu từ mô phỏng. Công thức tổng quát chỉ ở Kỹ sư. Bài 10.3 phân biệt dấu hiệu do Mei chọn với biểu diễn do mô hình học. Kiểm tra cả hai ngôn ngữ ở mốc 8 và 9, với 20 yêu cầu trước và sau báo nhầm. Đối chiếu vector và từng kết quả với hình.

## 2027-01-02 • V6.2.4 • Tìm kiếm theo nghĩa

Bài 10.3 giữ bản ghi 01:47 của 10.2. Bản đồ tĩnh hai chiều dùng các cặp số minh họa để học sinh tự đọc vị trí trên cả web và bản ngoại tuyến. Bảng đối chiếu cho thấy vì sao cần đọc lại bản ghi. Tham khảo [Semantic Search](https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html).

## 2027-01-02 • V6.2.3 • DeepSeek trong bài 10.2

Giữ phần Điều tra đơn giản. Thêm mục con mặc định đóng trong Kỹ sư với một phiên Terminal theo bài 2.8. Dùng [mẫu gọi API của DeepSeek](https://api-docs.deepseek.com/) với deepseek-flash và bản ghi giả lập không có hai điểm số. Phản hồi rút gọn là minh họa. Kiểm tra lệnh bằng khóa giả và curl mô phỏng, đối chiếu JSON, kiểm tra cuộn ngang và mở mục ngoại tuyến. Không gọi dịch vụ thật trong kiểm thử.

## 2027-01-02 • V6.2.2 • Nhà cung cấp mô hình và API

Bài 10.2 tiếp nối câu hỏi ở 10.1 và dùng lại kiến thức API, JSON của 2.8. Ba hình tĩnh và hai mẫu JSON cho thấy dữ liệu đi ra ngoài trường ngay cả khi phản hồi không nhắc lại điểm số. Không gọi API thật. Đối chiếu [hướng dẫn bảo vệ khóa API](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety) về việc giữ khóa ở máy chủ. Kiểm tra cấu trúc và nội dung mẫu theo ngôn ngữ, đường dẫn từ 10.1 và menu trên web lẫn bản ngoại tuyến.

## 2027-01-02 • V6.2.1 • So sánh cảnh báo trong bài 9.1

Thay thanh trượt bằng hình tĩnh để thấy hai chương trình cạnh nhau ở cả ba mức 2, 20 và 51. Giữ 50 làm câu hỏi suy luận và chuyển tiếp sang cách B học ngưỡng ở bài 9.2. Kiểm tra hình, văn bản thay thế, kích thước trên màn hình hẹp và câu trả lời trong cả hai ngôn ngữ trên web và bản ngoại tuyến.

## 2027-01-02 • V6.2.0 • Tổng quan Module 10 và bài 10.1

Tiếp nối 9.5 bằng một câu hỏi về Exam App. Sơ đồ kiến trúc phân biệt ứng dụng với mô hình. Sơ đồ tuần tự giúp học sinh lần theo bản ghi 01:47 mà không cần điều khiển mô phỏng. Bổ sung nguyên tắc chọn hình tĩnh trong AGENTS.md. Kiểm tra tiêu đề song ngữ, ảnh và điều hướng 9.5 → Tổng quan 10 → 10.1 trên web và bản ngoại tuyến. Giữ bốn bài còn lại trong danh sách dự kiến.

## 2027-01-02 • V6.1.6 • Câu trả lời từng bước trong bài 9.4

Giữ nguyên câu hỏi về điểm Toán của Andy và chỉ đổi nhật ký đi kèm. Dùng câu trả lời viết sẵn, tô sáng phần vừa thêm và cập nhật ba gợi ý sau mỗi bước. Thanh minh họa không phải xác suất đo từ mô hình. Một bước có thể gộp nhiều token. Kiểm tra hai ngôn ngữ trên web và bản ngoại tuyến với cả hai trạng thái nhật ký, tạm dừng và làm lại.

## 2027-01-02 • V6.1.5 • Lớp ẩn trong bài 9.3

Tách ba đầu vào và cho hai nơ-ron cùng lớp ẩn kết hợp hai dấu hiệu mỗi nhánh. Hình và mô phỏng dùng chung thứ tự. Khi đổi dữ liệu, người học dự đoán lại trước khi chạy bốn bước. Chỉ thao tác học mới điều chỉnh trọng số.

## 2027-01-02 • V6.1.4 • Temperature trong bài 9.5

Giữ ba nhận định trong Điều tra. Thay mô phỏng Temperature bằng một đoạn ngắn trong Kỹ sư và kết thúc bằng cách Mei đối chiếu câu trả lời với nhật ký gốc.

## 2027-01-02 • V6.1.3 • Vì sao AI trả lời sai?

Bài 9.5 giữ hai dòng nhật ký từ 9.4 và một lỗi gán nhầm ứng dụng. Ba nhận định minh họa ba mức bằng chứng. Biểu đồ Temperature nằm trong mục con của Kỹ sư để học sinh có thể kiểm chứng câu trả lời trước khi tìm hiểu cách chọn token.

## 2027-01-02 • V6.1.2 • Điều tra bài 9.2

- Đặt dự đoán cạnh nhãn Mei xác nhận, hiển thị lỗi sau từng lần thử và so sánh kết quả bằng thanh chia sáu phần. Tách lựa chọn của học sinh, dự đoán của máy và bước kiểm chứng bản ghi 09:00 để làm rõ hai nguyên nhân khác nhau cùng có 20 lần bị từ chối.

## 2027-01-02 • V6.1.1 • Bố cục thực hành Module 9

- Tách sáu khung thực hành khỏi lưới ba cột và nền mặc định. Nhóm bốn nút 9.1 thành một hàng, so sánh hai chương trình theo chiều rộng khung, giữ nhận định 9.5 ở một vị trí. Kiểm thử cả chiều rộng tiêu đề và vị trí nút vì không tràn ngang vẫn có thể bị chia cột sai.

## 2027-01-02 • V6.1.0 • Năm câu hỏi về AI

- Gộp ba bài nơ-ron và hai bài về ngôn ngữ, giữ một câu chuyện song ngữ. 9.1–9.5 dùng s91, s92, s93, s96, s98 để bảo toàn chủ đề liên kết cũ. s94 và s95 chuyển tới s93, s97 tới s96. Mỗi ngôn ngữ có 50 bài, 61 trang nội dung và ba đường dẫn chuyển tiếp.
- Thay phép tính tay bằng thẻ có nhãn, mô phỏng bốn bước, thay đổi một kết nối, ghép câu và đối chiếu bằng chứng. Giữ biểu đồ Temperature để phân biệt xác suất với độ đúng.

## 2027-01-02 • V6.0.14 • Theo dấu mẫu D qua mạng 3–2–1

- 9.4 tách nhiệm vụ của từng nơ-ron khỏi phép tính bias. Ba hình song ngữ lần lượt giải thích mục đích, các lớp và đường góp điểm. Lab có bốn bước do người học điều khiển, dùng chung phép tính với chế độ xem ngay. Ba thử nghiệm độc lập nối 9.3 với trọng số N2 → N3 ở 9.5.

## 2027-01-02 • V6.0.13 • Từ số yêu cầu đến tổng điểm

- 9.2 thu đều thang số để tách cả ba đầu mũi tên khỏi mẫu 24. 9.3 phân biệt mẫu A/B với chương trình A/B, đổi riêng loại dữ liệu để quan sát tổng giảm từ 5 xuống 2. Lab hiển thị phép so sánh với ngưỡng và phân biệt mẫu tự chỉnh. Kiểm thử thêm ở chiều rộng 320 px.

## 2027-01-01 • V6.0.4 • Một nơ-ron

- Module 9 có tám bài. Mở 9.3 về một nơ-ron, để cấu trúc mạng và huấn luyện ở 9.4–9.5, chuyển các chủ đề ngôn ngữ sang 9.6–9.8. Giữ nguyên liên kết đã xuất bản.
- Tách ngưỡng đếm 8 khỏi ngưỡng điểm 3. Trọng số đặt trước cho minh họa. Kiểm tra bốn mẫu, giờ biên, ngưỡng bằng nhau, bias, thay trọng số và làm lại ở cả hai ngôn ngữ. Tham khảo [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course/neural-networks/nodes-hidden-layers).

## 2027-01-01 • V6.0.3 • Theo dấu Gallery qua 9.1 và 9.2

- Thay tình huống tài khoản riêng của V6.0.2 bằng A01 chung cho hai bài VI/EN. Phân biệt bằng chứng gán nhãn với đặc trưng dự đoán, giữ sự cố Module 8 độc lập. Chuyển phần hàm mất mát chi tiết ra khỏi bài nhập môn.
- Kiểm tra bảng lịch sử với dữ liệu huấn luyện, điều kiện bằng ngưỡng, các ngưỡng hòa, JSON, dự đoán 100 và làm lại trên web và offline. Xem SCENARIOS.md để đối chiếu.

## 2027-01-01 • V6.0.2 • Học từ các ví dụ

- Bài 9.2 VI/EN cho kéo ngưỡng trên cùng một trục số, thử toàn bộ 26 ngưỡng và chấm riêng tập kiểm thử. Giữ nguyên nhãn khi di chuyển ranh giới. Chỉ dùng dữ liệu huấn luyện để chọn ngưỡng.
- Kiểm tra trường hợp bằng ngưỡng, kết quả hòa, lỗi ở thẻ 9, làm lại và điều hướng từ 9.1 trên web và offline. Bài 9.3 vẫn là nội dung dự kiến.

## 2027-01-01 • V6.0.1 • Bắt đầu Phần II

- Mở tổng quan 9 và bài 9.1 song ngữ sau 8.5. Danh mục phân biệt các trang đã đăng và 23 bài dự kiến. Đến cuối 9.1 chỉ dẫn về mục lục, không tạo liên kết trống.
- Bốn minh họa SVG và bài dự đoán chạy tại chỗ, dùng cùng dữ liệu web/offline. Kiểm tra số trang, trình tự đọc, hiển thị kết quả, sửa lựa chọn và làm lại trong bộ kiểm thử. Tham khảo định nghĩa hệ thống AI của [OECD](https://doi.org/10.1787/623da898-en).

## 2027-01-01 • V6.0.0 • Mục lục hai phần

- VI/EN giữ 8 module trong Phần I. Phần II hiển thị 24 tên bài dự kiến (6, 5, 5, 8) trong 4 module có thể mở và thu gọn. Chưa đưa bài dự kiến vào đường dẫn hay điều hướng bài kế tiếp để tránh trang trống.
- Đã build web, Pages và offline, chạy test:pages và so sánh mục lục 110 trang với bản trước. Kiểm tra thêm thao tác mở, đóng và cuộn trên trình duyệt khi có thể chạy Chrome.

## 2026-12-31 • V5.0.58 • Kích thước minh họa

- Cả tám module VI/EN dùng chiều rộng tối đa 560 px cho hình mở đầu, 540 px cho sơ đồ và 480 px cho hình bổ trợ. Căn giữa và thu theo khung, giữ tỉ lệ gốc. Không giới hạn chiều rộng cửa sổ Terminal.
- Thay bố cục xếp dọc V5.0.57 ở bài 2.5 bằng một hình ngang duy nhất để giảm chiều cao trên điện thoại. Giữ cả hai cảnh, alt và chú thích.
- Kiểm tra mẫu ở mỗi module và hình bài 2.5 tại 320, 390, 1280 px trong cả hai ngôn ngữ.

## 2026-12-31 • V5.0.57 • Cùng một laptop, hai góc nhìn

- Bài 2.5 VI/EN đặt hình giữa hai mục thực hành trong Điều tra. Người học vẫn thấy hình khi đóng cả hai mục. Chú mèo trên màn hình giúp nhận ra cùng một máy Mac.
- Dùng chung SVG có chữ viết tay chuyển thành đường nét. Màn hình nhỏ tách hai cảnh để giữ số cổng dễ đọc.
- Kiểm tra thứ tự, ảnh tải được, bố cục và chiều rộng ở 320, 390, 1280 px trên cả hai bản.

## 2026-12-31 • V5.0.56 • Lệnh và kết quả trong bài 2.5

- Thay quyết định chỉ hiển thị kết quả ở V5.0.54. Cả hai ngôn ngữ hiển thị lệnh đã dùng cho hai cổng TCP 80 và 443 trên router nhà ngay trước đầu ra để người học phân biệt thao tác và kết quả.
- Giới hạn thực hành ở router được phép kiểm tra. Học sinh chưa cài Nmap có thể đọc mẫu. Giải thích các tùy chọn sau Terminal.
- Kiểm tra dòng lệnh và dòng báo cáo kế tiếp trong cùng cửa sổ, giữ kiểm tra hai cổng ở cả hai ngôn ngữ.

## 2026-12-31 • V5.0.55 • Trạng thái TCP và UDP trên macOS

- Bài 2.6 VI/EN đặt hai kết quả netstat cạnh nhau trong Kỹ sư, sau sơ đồ bắt tay. Dùng các dòng đã ghi trên Mac để nối LISTEN ở bài 2.5 với ESTABLISHED. Giữ phần DNS và QUIC ở các bài liên quan.
- Giải thích việc truyền lại ngay trong tình huống mất phần 2. Giữ các hình và rút gọn phần HTTPS để tránh lặp bài 2.4 và 2.11.
- Kiểm tra hai lệnh, hai dòng mẫu mỗi lệnh, cột trạng thái và khả năng cuộn trong Terminal ở 320, 390 và 1280 px bằng scripts/smoke-pages.mjs.

## 2026-12-31 • V5.0.54 • Hai góc nhìn về cổng TCP

- Bài 2.5 VI/EN đặt kết quả lsof cạnh ví dụ gateway trong Điều tra. Bỏ câu hỏi Internet và đoạn xử lý lỗi riêng để tập trung vào địa chỉ lắng nghe và khả năng kết nối từ một máy.
- Dùng kết quả netstat và Nmap do người học cung cấp. Nmap chỉ là mẫu đọc, không yêu cầu cài đặt. Phân biệt tên dịch vụ theo quy ước với bằng chứng kết nối. Dẫn sang 2.6 và 2.10.
- Kiểm tra hai bản trên web và offline, vị trí hai mục thực hành, hình minh họa, cuộn ngang Terminal và liên kết tới sơ đồ ở 2.10.

## 2026-12-31 • V5.0.53 • Tên bài trong mục lục

- Rút gọn nhãn điều hướng của 2.4, 2.6, 3.5, 4.1, 4.3, 4.4, 5.4, 6.1, 6.2 và 6.4. Giữ các bản dịch đã đủ gọn. Bài 2.1 giữ nguyên.
- Học sinh cần biết bài nói về việc gì trước khi biết tên giao thức. Giữ TCP và UDP cùng cụm trên thẻ chuyển bài. Tên đầy đủ của OAuth và OpenID Connect vẫn có trong bài 5.4.
- Đối chiếu mục lục với thẻ chuyển bài trên mobile và desktop, kiểm tra liên kết và bản offline. Không đổi nội dung, URL hay thứ tự.

## 2026-12-31 • V5.0.52 • Định tuyến và quyền kết nối

- Hai ngôn ngữ. Tách 2.9 khỏi 2.10 vì chọn đường và áp dụng quy tắc cần bằng chứng khác nhau. Giữ một sơ đồ mạng trường, chuyển ví dụ cơ sở dữ liệu ở 2.5 sang 2.10. Duy trì đường dẫn ngăn xếp mạng ở s29 và số mới 2.11.
- 2.4 đưa đọc chứng chỉ vào Điều tra, giữ hình và dẫn sang Module 4. 2.8 giữ API cùng JSON để học sinh đọc ngay kết quả lịch thi trước mẫu Harvard Dataverse.
- Kiểm tra số bài, liên kết tới mục đóng, hiển thị bảng trên điện thoại, JSON và Terminal riêng biệt, lab web và offline.

## 2026-12-31 • V5.0.51 • Địa chỉ trong mạng nhà và trên Internet

Tách bài mở đầu Module 2 thành hai mục tiêu để người mới có thể kiểm chứng từng phần. Bài 2.1 dùng máy in để phân biệt IP nguồn và đích. Bài 2.2 theo dõi hai thiết bị qua NAT. Chia lại các thực hành macOS của V5.0.48, giữ cách đọc Terminal ở V5.0.49 và lưu ý riêng tư ở V5.0.50. Đưa hình IPv4 lên đầu và thêm hình so sánh mạng theo mặt nạ.

Giữ đường dẫn theo chủ đề, thêm s21b, đổi số hiển thị cho các bài sau. Kiểm tra 108 trang song ngữ và trang gốc, thứ tự menu, liên kết, năm Terminal, sơ đồ, bản offline và nhãn 2.10. Dùng độ dài làm dấu hiệu cần đọc lại, không làm giới hạn bắt buộc.

## 2026-12-31 • V5.0.50 • Thực hành an toàn và bằng chứng

Bổ sung cho V5.0.49. Giữ hình và giao diện. Dịch mô tả ảnh ở 1.1 và 2.5–2.8, làm rõ cách đọc HTTP và dữ kiện gửi ra ngoài. Dẫn dắt 4.5, 5.3 và 7.3 theo điều cần quan sát. Dùng tab riêng để lỗi thiết lập không dẫn tới ghi nhầm tệp. Máy chủ 5.2, 5.3, 6.1 và 6.2 chỉ báo sẵn sàng sau khi mở cổng thành công, tránh nhầm phiên bản máy chủ.

Kiểm tra hai ngôn ngữ bằng build, test editorial, technical text và syntax. Thử lỗi thư mục, cổng bận, đối chiếu mã HTTP và trạng thái dữ liệu từ đầu mỗi lab. Lần rà soát trên Linux dùng zsh và localhost. Docker 7.3 chỉ kiểm tra tĩnh, chưa chạy trên macOS.

## 2026-12-31 • V5.0.49 • Thực hành Terminal

Chuẩn hóa 22 bài và trang hướng dẫn ở cả hai ngôn ngữ. Chuyển thao tác mở Terminal sang hướng dẫn chung để giảm lặp. Trong bài 2.2, giải thích hai dòng Address ngay dưới kết quả bằng các nhãn Server và Name. Gộp lệnh và đầu ra của bài 2.4, giữ khối lệnh Python dài của 6.4 có thể thu gọn và mẫu kết quả đọc riêng. Giữ thứ tự khi thao tác phụ thuộc nhau và giữ nhãn máy chủ, máy khách để tránh chạy nhầm cửa sổ.

Đối chiếu văn bản lệnh, kết quả, hình và các điều kiện an toàn. Kiểm tra liên kết từ 2.1 tới hướng dẫn, số lần hiển thị lệnh trong 2.2, tô màu mã nguồn và thanh Terminal trên web và bản offline.

## 2026-12-31 • V5.0.48 • Bốn thao tác trên macOS trong bài 2.1

Bỏ hướng dẫn iPhone để học sinh theo một môi trường xuyên suốt. Giữ điện thoại trong hình để so sánh hai thiết bị. Tách phần thực hành thành bốn mục tìm IP của Mac, đối chiếu router, thử ping và xem IP công cộng. Chuyển cách tìm IP theo tên giao diện sang Kỹ sư để người mới chưa cần biết en0. Tách vai trò default gateway khỏi khái niệm số cổng dịch vụ. Kiểm tra thứ tự, thao tác đóng mở, tám hình và năm Terminal ở mỗi ngôn ngữ.

## 2026-12-31 • V5.0.47 • Kiểm tra kết nối trong bài 2.1

Dùng địa chỉ Router trên Wi-Fi nhà và bốn yêu cầu ping trên macOS. Đặt kết quả mẫu và hình so sánh trong Điều tra, giải thích ICMP trong Kỹ sư. Hai tình huống có cùng phản hồi từ router để học sinh phân biệt mạng nội bộ với đường ra Internet. Kiểm tra hai ngôn ngữ, số phản hồi, thời gian khứ hồi, trường hợp không có phản hồi và bố cục Terminal ở 320 và 390 px.

## 2026-12-31 • V5.0.46 • Tổng quan tám module

Đồng bộ 16 trang Việt và Anh. Giữ tình huống, hình và kiến thức nền, kết bằng một đoạn ngắn giúp người học hình dung việc sắp làm. Bỏ danh sách Lộ trình học riêng của Module 1 từ V5.0.14 và số bài trong đoạn dẫn của Module 5–6 vì Mục lục đã cung cấp thứ tự và liên kết. Cách này giảm cuộn trên điện thoại và tránh hai danh sách cạnh nhau trên máy tính.

Khi kiểm tra, đối chiếu hình, đoạn dẫn, Mục lục và liên kết tới bài đầu tiên ở cả hai ngôn ngữ trên web và bản offline. Kiểm tra dữ liệu dịch của Tổng quan 3–7.

## 2026-12-31 • V5.0.45 • Tình huống và sơ đồ

- Đặt một hình quan sát trước câu hỏi ở 43 bài. Chuyển các hình có kết quả vào phần giải thích để học sinh có thể dự đoán. Hình có thể dùng chung, nhưng mô tả phải theo ngôn ngữ.
- Bài 1.5 và 1.6 bắt đầu bằng nhật ký, sau đó áp dụng vào hạn mức ngân hàng trong Kỹ sư. Giữ hạn mức tách biệt với số dư. Bài 2.9 tiếp tục với Andy rồi chuyển sang ví dụ Harvard bên cạnh sơ đồ đã bỏ số bài cũ.
- Bài 7.1 đưa khái niệm hạ tầng vào phần giải thích. Bài 8.4 dành câu hỏi khôi phục cho Điều tra để tập trung vào khoanh vùng trước.

## 2026-12-31 • V5.0.44 • Phân biệt tình huống và lời giải thích

Dùng Tình huống (Scenario) cho câu chuyện và câu hỏi luôn hiển thị. Hai nhãn cũ cùng bắt đầu bằng “Khám phá”, khiến người đọc khó phân biệt lúc dự đoán với lúc mở lời giải thích. Đồng bộ ba mục Khám phá ý chính, Điều tra và Kỹ sư (Discover the main idea, Investigate, Engineer) giữa trang hướng dẫn và 43 bài ở mỗi ngôn ngữ.

## 2026-12-31 • V5.0.43 • Ba mục chính và lệnh có thể sao chép

- Đồng bộ 17 bài ở hai ngôn ngữ (2.4–2.9, 4.1, 5.3, 6.1, 6.2, 6.4, 7.3 và 8.1–8.5). Gom kiến thức, hình và thực hành vào ba mục để khi thu gọn người học vẫn thấy đủ lộ trình. Giữ câu nối và điều hướng bên ngoài. Ở 8.1 giữ biểu đồ với bộ điều khiển để thấy ngay tác động của ngưỡng.
- Bỏ dấu nhắc đầu lệnh trong 17 bài có Terminal dùng dấu phần trăm và sửa lời hướng dẫn tương ứng. Học sinh có thể sao chép nguyên dòng. Dấu phần trăm thuộc lệnh hoặc kết quả vẫn giữ nguyên. Quy tắc này thay cho việc giữ dấu nhắc khi chuẩn hóa Terminal ở V5.0.41.
- Đối chiếu lệnh, kết quả, hình, chú thích và liên kết với V5.0.42. Kiểm tra thứ tự và nội dung khi thu gọn trên cả 86 trang bài học. Kiểm thử bộ lọc, thanh ngưỡng, thứ tự thao tác, nút đặt lại và trạng thái sau khi mở lại trên web và offline.

## 2026-12-31 • V5.0.42 • Câu hỏi có mục đích

- Rà soát tám module tiếng Việt và tiếng Anh. Giữ các tình huống buộc người học vận dụng kiến thức, kể cả khi hình thức giống nhau như ba tình huống ở 1.1. Bỏ câu hỏi trùng ý và chuyển lời gợi nhớ đơn thuần thành liên kết trong câu.
- Ở 3.2, quan sát một shell không đủ để kết luận hai tiến trình có chia sẻ trang nhớ hay không. Bỏ cặp hỏi đáp cuối Terminal, giữ giải thích trong Kỹ sư. Ở 3.3, dùng quyền 640 để học sinh chọn đúng nhóm quyền của Andy. Ở 8.5, tập trung vào sự kiện nào quy tắc cảnh báo đã bỏ sót.
- Khi kiểm tra, đối chiếu câu hỏi với dữ kiện và lời giải ở từng ngôn ngữ. Giữ câu hỏi mở bài, câu nối, hình, lệnh, kết quả mẫu và điều khiển lab.

## 2026-12-31 • V5.0.41 • Cửa sổ Terminal

- Thống nhất thanh Terminal cho cả hai ngôn ngữ bằng một lớp CSS dùng chung với ba chấm màu. Chín bước Docker ở 7.3 dùng cùng một tab. Số bước chỉ xuất hiện trong tiêu đề để người học không nhầm số bước với số cửa sổ cần mở.
- Ở 5.2, 5.3, 6.1 và 6.2, thay quy ước Terminal 1/2 bằng vai trò Máy chủ và Máy khách (Server và Client) trong hướng dẫn và chú thích. Học sinh biết nơi khởi động, gửi yêu cầu và dừng máy chủ trên cùng một máy Mac.
- Đối chiếu từng khối pre và hình với V5.0.40. Kiểm tra thanh tiêu đề, vị trí sát khối lệnh, nhãn vai trò, cuộn ngang và bản offline. Giữ nguyên lệnh, dấu nhắc, kết quả, màu cú pháp và khối mã nguồn độc lập.

## 2026-12-31 • V5.0.40 • Kiến thức nền và cách đọc Module 7–8

- Song ngữ, 2 tổng quan và 10 bài. 7.1 phân biệt máy vật lý, VM, cloud và load balancer; 7.2 phân biệt đường mạng, xác minh danh tính và quyền; 7.3 gom chín bước Docker theo ba mục tiêu, giữ lệnh/output và lưu ý pull image không bị giới hạn bởi mạng của container; 7.4 thêm lớp chú giải hierarchy và YAML; 7.5 phân biệt tên Secret, token và mật khẩu, core API group và mã hóa khi lưu trữ.
- 8.1 so sánh log/metric/alert; 8.2 trực quan T17/R9/T18/T42 và span, đọc mili giây; 8.3 trình bày impact/scope/urgency thành bảng, phân biệt tín hiệu, bằng chứng, giả thuyết; 8.4 thể hiện lưu bằng chứng và containment song song; 8.5 đối chiếu > với >=, nối Module 1. Giữ dữ kiện, hình, mockup và các bài thực hành tương tác; không thêm ví dụ mới.
- Lý do: học sinh hiểu quan hệ và điều kiện trước khi đọc config, log hoặc chuỗi lệnh; tránh kết luận từ tên giống nhau hoặc cảnh báo, phân biệt ngưỡng bằng nhau. Bảng/sơ đồ HTML nhỏ dùng màu hiện hành và điều chỉnh cho mobile, không thêm asset mới.
- Nguồn: [Docker](https://docs.docker.com/learn/paths/get-started-with-docker-containers/), [Kubernetes components](https://kubernetes.io/docs/concepts/overview/components/), [Admission controllers](https://kubernetes.io/docs/reference/access-authn-authz/admission-controllers/), [Secrets good practices](https://kubernetes.io/docs/concepts/security/secrets-good-practices/), [RBAC good practices](https://kubernetes.io/docs/concepts/security/rbac-good-practices/), [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/), [NIST SP 800-61r3](https://csrc.nist.gov/pubs/sp/800/61/r3/final).

## 2026-12-30 • V5.0.39 • Biểu diễn quyền Unix bằng số

- Bài 3.3 song ngữ bổ sung giá trị r/w/x = 4/2/1 và cách cộng từng nhóm; ánh xạ notice.txt từ -rw-r----- sang 640 trước lab. Dùng palette quyền hiện hành, không đổi hình hoặc tình huống. Dấu chỉ loại tệp không tham gia phép tính. Không thêm bit đặc biệt vào bài nền tảng.
- Terminal cho thấy chmod u=rw,g=r,o= và chmod 640 tạo cùng bộ quyền, g-r đổi 640 thành 600. Kỹ sư so sánh 600/640/644/777, giải thích vì sao tránh cấp mọi quyền và nối nguyên tắc quyền tối thiểu. Không hướng dẫn chạy chmod 777.
- Lý do: không để học sinh gặp biểu diễn số khi chưa biết cách ánh xạ ký tự và nhóm. Quy tắc hiện hành áp dụng cho các biểu diễn tương đương trên toàn notebook. Kiểm tra ma trận, thứ tự nhóm, lệnh/output song ngữ, CSS mobile và các trang dựng trong CI; giữ nguyên phạm vi và địa chỉ bài.

## 2026-12-30 • V5.0.38 • Quyền truy cập, token và kiểm thử ứng dụng

- Bài 3.3 dùng ma trận r/w/x, tách 10 ký tự Unix thành loại tệp, chủ sở hữu, nhóm, người khác; không thay dữ kiện, sơ đồ hay output Terminal; chỉ gia cố lệnh tạo thư mục tạm. Bài 5.3 dùng cùng kiểu so sánh vai trò và phạm vi, gom phần đọc các đoạn Python vào mục mở rộng. Sửa trích dẫn f-string từ hai dấu ngoặc thành một cặp; code đầy đủ đã đúng.
- 5.1 làm rõ giới hạn MFA (OTP có thể bị lừa nhập); 5.2 phân biệt nơi lưu cookie/phiên, quy tắc trình duyệt và curl, đóng phiên phía server. Dùng lab_dir=$(mktemp -d) && cd "$lab_dir" ở 3.3, 5.2–5.3, 6.1–6.2 để dừng nếu tạo thư mục tạm thất bại; cd với chuỗi rỗng có thể thành công mà không đổi thư mục. Bảo vệ toàn bộ khối tạo file bằng điều kiện chuyển thư mục tạm thành công. 5.4 so sánh token truy cập, ID token, refresh token và cookie phiên, giữ flow PKCE và dữ liệu mẫu.
- 6.1 phân biệt kiểm tra dữ liệu và nghiệp vụ, chỉ rõ lab phản hồi HTTP chưa tự chứng minh trạng thái đã lưu; 6.2 cùng giáo viên, hành động, phòng 20, chỉ đổi ID; sửa câu tiếng Việt về phân quyền cấp đối tượng. 6.3 đặt nguyên tắc dữ liệu/chỉ dẫn và phòng ngừa trước phân loại XSS, giữ toàn bộ ví dụ kỹ thuật; 6.4 ba bằng chứng (phản hồi, dữ liệu, log), không đồng nhất mô phỏng với kiểm thử ứng dụng thực tế.
- Nguồn: [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html), [OWASP Session Management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html), [OAuth Security BCP RFC 9700](https://www.rfc-editor.org/rfc/rfc9700.html), [OIDC Core](https://openid.net/specs/openid-connect-core-1_0.html), [OWASP BOLA](https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/), [XSS Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html).
- Không đổi dữ kiện trong SCENARIOS.md, số bài, điều hướng hoặc asset; kiểm tra song ngữ và lab trước khi duyệt preview. Build và CI sau khi duyệt commit.

## 2026-12-30 • V5.0.37 • Thứ tự tiếp nhận kiến thức trong Module 3–4

- Hai tổng quan và 10 bài, cả hai ngôn ngữ: duy trì notice.txt, Andy/Mia/cô Mai, cùng máy Mac và thông báo thi. 3.1 giới thiệu kiểm tra danh tính/quyền, dẫn tới 3.3; 3.2 đưa bảng trang và hình minh họa vào Điều tra, chuyển các vùng bộ nhớ xuống Kỹ sư, đọc PID/UID/RSS trước rồi lần theo PPID. 3.3–3.5 làm rõ dự đoán, quyền thực thi và giới hạn tác động so với vá lỗi, nhắc dọn đúng lab đã tạo.
- 4.1 gom trò chơi bốn bit và tham chiếu tùy chọn lệnh vào mục riêng; dùng từ TIME trong bài Caesar theo ngữ cảnh giờ thi. Giữ cảnh báo AES-CBC demo trước thao tác. 4.2 phân biệt mã hóa khóa công khai và thỏa thuận khóa; 4.3 nhấn mạnh đầu vào byte và nguồn tham chiếu tin cậy; 4.4 phân biệt chữ ký thông báo với chứng chỉ website. 4.5 giữ năm giai đoạn, gom phân tích thuật toán/chữ ký trong bản ghi vào mục chuyên sâu; kiểm chứng theo [RFC 9846](https://www.rfc-editor.org/info/rfc9846) (tháng 7/2026, thay thế RFC 8446), giữ bản ghi thực tế không sửa.
- Lý do: học sinh hiểu câu hỏi an ninh trước cơ chế, không phải nhớ mọi thuật ngữ và trường output cùng lúc. Không thêm checkpoint, không đổi trình bày chung, không bỏ cơ chế chuyên sâu. Tách cảnh báo an toàn/riêng tư khỏi thủ tục học và giữ quyền tối thiểu.
- Trạng thái: bản cập nhật chuẩn bị preview, chưa commit hoặc deploy. Đã kiểm tra tĩnh 24 trang song ngữ, 46 khối pre và 30 hình nguyên byte, 138 liên kết nội bộ preview, cấu trúc HTML và cú pháp JS. Preview dùng CSS hiện tại; chưa chạy kiểm tra viewport/tương tác vì Chromium cục bộ thiếu binary. Tô màu Bash trong preview dùng palette hiện có; bản phát hành vẫn dùng Prism. Build Astro/CI và deploy xác minh khi phát hành sau duyệt.

## 2026-12-30 • V5.0.36 • Đúng kiến thức, đúng thời điểm trong Module 2

- Tạo định hướng bốn việc trong tổng quan (địa chỉ, dịch vụ, bảo vệ, phản hồi); giữ nguyên chín bài, cấu trúc, ví dụ, asset và khối code/Terminal.
- 2.2: hướng dẫn thực hành DNS bằng macOS, cho phép đọc mẫu nếu thiếu thiết bị hoặc không muốn gửi truy vấn. 2.3: giải thích TLS theo mục đích, giữ bảy sơ đồ và kết quả Terminal; rút gọn phần chứng chỉ/bằng chứng, dẫn tới 4.3–4.5. Nêu rằng sơ đồ giản lược bỏ bước TCP. Không dạy lại toàn bộ thuật toán trước Module 4.
- 2.4: phân biệt địa chỉ, cổng đích và giao thức vận chuyển. Trong ví dụ, TCP 443 và UDP 53 là các cổng theo giao thức; DNS cũng dùng TCP. 2.5: giải thích bắt tay TCP và TLS là hai việc khác nhau trong kết nối HTTPS qua TCP. 2.9: ghép chuỗi hoạt động và nêu HTTPS qua QUIC/UDP là trường hợp khác.
- Lý do: học sinh hiểu cơ chế ở đúng thời điểm, giảm đoạn lặp, không làm mất minh họa đã duyệt. Đối chiếu [TLS 1.3 CertificateVerify (RFC 8446)](https://www.rfc-editor.org/rfc/rfc8446.html#section-4.4.3), [DNS (RFC 1035)](https://www.rfc-editor.org/rfc/rfc1035.html#section-4.2), [HTTP/3 (RFC 9114)](https://www.rfc-editor.org/rfc/rfc9114.html) và [TLS trong QUIC (RFC 9001)](https://www.rfc-editor.org/rfc/rfc9001.html).
- CI lần đầu báo lỗi parser MDX ở 2.3; giữ mỗi khối details của 2.3–2.4 trên một dòng như bản trước. Đối chiếu text, ảnh, liên kết và code không đổi với preview đã duyệt. Không thay nội dung học tập.
- Kiểm tra hai ngôn ngữ, đường dẫn, khối code, ảnh, mobile và desktop trong preview. Không đổi các bài ngoài phạm vi. Duyệt preview trước khi commit/push; CI và kiểm tra deploy chỉ sau khi được duyệt.

## 2026-12-30 • V5.0.35 • Chuẩn hóa hướng dẫn người viết và agent

- Tách AGENTS.md thành một bộ quy tắc theo chủ đề, hồ sơ tình huống theo module và lịch sử quyết định. Giữ nguyên toàn bộ lịch sử V5.0.34 trở về trước.
- Bổ sung đối tượng học, mục tiêu có thể quan sát, thứ tự kiến thức, kiểm chứng bằng nguồn chính thức, an toàn thực hành, thuật ngữ song ngữ và checklist theo phạm vi. Giữ thiết kế, cách chọn ví dụ và quy tắc CI/Pages đã duyệt.
- Quy tắc hiện hành thay thế các hướng dẫn cũ về in đậm tên giao thức, lời dẫn tùy chọn và số bài Module 2. Giữ khả năng học bằng kết quả mẫu và quyền riêng tư khi dùng dịch vụ bên ngoài.
- Phạm vi là tài liệu hướng dẫn và metadata phiên bản, không đổi bất kỳ bài học, hình, CSS, code bài thực hành hoặc tương tác nào. Kiểm tra hash hoặc đối chiếu byte các file source/asset và lịch sử. Kiểm tra đường dẫn tương đối mới và CI. Hai kiểm thử editorial/technical-text vẫn cần chạy riêng khi liên quan; không coi CI tự động đã gọi chúng.

---

# Security Notebook • Nhật ký quyết định cho agent

Đọc trước khi chỉnh sửa V5. Ghi thêm ngày, phiên bản, phạm vi, quyết định, lý do và cách kiểm tra khi có thay đổi đã được duyệt. Nếu quyết định mới thay thế quyết định cũ, dẫn lại mục cũ và nêu lý do. Phân biệt đề xuất với tính năng đã triển khai.

## 2026-12-30 • V5.0.34 • Tôn trọng giá trị của mọi nội dung học tập

- Mọi nội dung được giữ lại phải có mục đích học tập rõ ràng. Không dùng nhãn hoặc câu dẫn “Bạn có thể bỏ qua phần này”, “Phần này không bắt buộc”, “This section is optional” hay câu tương đương để mô tả kiến thức. Nếu nội dung không đủ giá trị học tập độc lập, cân nhắc gộp hoặc loại bỏ khi được duyệt.
- Phân biệt việc học với điều kiện thực hành. Nếu chưa có thiết bị hoặc phần mềm phù hợp, hướng dẫn đọc kết quả mẫu. Nếu hệ điều hành hạn chế quyền, dừng thao tác và dùng phần giải thích trong bài. Không hướng học sinh nâng quyền chỉ để chạy lệnh minh họa.
- Giữ cảnh báo trước thao tác liên hệ dịch vụ bên ngoài, ví dụ ipify ở 2.1. Học sinh có thể dùng kết quả mẫu mà không gửi yêu cầu hay chia sẻ địa chỉ IP. Giữ những từ “tùy chọn”, “bỏ qua”, “optional”, “skip” khi có nghĩa kỹ thuật chính xác, ví dụ tham số lệnh hoặc bỏ dấu nhắc Terminal.
- Dùng câu dẫn nêu mục đích học tập hoặc liên hệ bài học sau. Phần Kỹ sư giúp hiểu cơ chế sâu hơn. Không yêu cầu học thuộc dữ liệu tham khảo, nhưng giúp học sinh biết dùng chúng.
- Quyết định này thay cho cách gắn nhãn tùy chọn trong V5.0.19, V5.0.32 và V5.0.33. Giữ nguyên điều kiện thiết bị và quyền lựa chọn khi có tác động đến quyền riêng tư. Rà soát cả 8 module, hướng dẫn cách học và hai ngôn ngữ. So sánh nguyên văn hình, caption, code, khối Terminal, liên kết, CSS và cấu trúc mục với bản trước; chạy CI.

## 2026-12-30 • V5.0.33 • Giảm số mục mở rộng ở bài 2.1

- Chỉ tách mục khi câu hỏi có giá trị học tập độc lập. Gộp ý giải thích được trong một hoặc hai câu vào ví dụ liên quan. Phần Kỹ sư thường chỉ cần 3–4 mục mở rộng, có thể thêm nếu cần cho việc học.
- Ưu tiên suy luận từ ví dụ và tra cứu khi cần. Dùng bảng ba dải IPv4 riêng để đối chiếu, không yêu cầu học thuộc. Giữ 127.0.0.1 cho bài 2.4 khi thực hành trên chính máy mình. Không đưa chi tiết của bài sau vào sớm.
- Trong bài 2.1, giải thích hai thiết bị cùng tải ngay ở NAT. Gộp IPv6 với cấu trúc địa chỉ, mặt nạ với bài tập xác định cùng mạng, bước xem IP công cộng với thực hành Mac. Giữ lời nhắc tùy chọn trước khi liên hệ ipify.
- Kiểm tra mỗi ngôn ngữ có ba mục con trong Điều tra và ba trong Kỹ sư. So sánh nguyên văn sáu hình và bốn khung Terminal với V5.0.32, kiểm tra bảng trên màn hình hẹp và giữ câu hỏi chuyển sang DNS.

## 2026-12-30 • V5.0.32 • Gateway và Terminal ở bài 2.1

- Giữ cùng một mạng nhà Andy. Phân biệt địa chỉ đích với chặng kế tiếp bằng hai việc in thời khóa biểu trong mạng nhà và tải từ website trường. Phân biệt router với vai trò gateway mặc định. Dùng mặt nạ mạng để xét cùng mạng, tránh suy từ IP riêng hay đuôi .1. Để tra tuyến đến từng đích cho bài 2.8.
- Thực hành Terminal bài 2.1 chỉ dùng macOS, đọc cấu hình trước khi thử dịch vụ bên ngoài. Giải thích tên dịch vụ Wi-Fi, tên thiết bị và tuyến mặc định có thể khác nhau. Không mặc định en0. Đặt cảnh báo trước lệnh liên hệ bên thứ ba, cho phép bỏ qua và không tự chạy lệnh.
- Giữ khung Terminal của 2.2. Đồng bộ lệnh và kết quả mẫu hai ngôn ngữ, tô vàng lệnh, xanh lá IP, xanh dương gateway. Ghi rõ nhãn để người học không phải dựa vào màu. Đối chiếu địa chỉ với hình, kiểm tra alt, chú thích, xuống dòng, cuộn ngang và liên kết chuyển bài trên cả hai bản.

## 2026-12-30 • V5.0.31 • Địa chỉ IP trước DNS

- Bắt đầu từ thiết bị của học sinh. Trước khi giải thích cách tìm, truyền hoặc bảo vệ một thứ, làm rõ đó là gì, nằm ở đâu, ai cấp hoặc quản lý và vì sao cần nó trong câu chuyện.
- Theo Andy tải thời khóa biểu trong cả hai ngôn ngữ. Dùng cùng sơ đồ mạng nhà với laptop 192.168.1.10 và điện thoại 192.168.1.11. Đánh dấu dải địa chỉ tài liệu là ví dụ. Không gọi địa chỉ IP là định danh cố định của người dùng, không coi NAT là xác thực hoặc là điều kiện của mọi kết nối.
- 2.1 giải thích địa chỉ, DHCP và NAT. 2.2 giải thích máy chủ, tên miền, bản ghi và tra cứu DNS. Phân biệt school.example trên giấy với harvard.edu trong Terminal. Giữ lệnh và kết quả mẫu. Sơ đồ chia sẻ dùng nhãn ngắn, alt và chú thích riêng từng ngôn ngữ.
- Chỉ mục hiện hành thay cho số bài ở các ghi chú cũ của Module 2. IP 2.1, DNS 2.2, HTTPS 2.3, cổng 2.4, TCP/UDP 2.5, HTTP 2.6, API 2.7, định tuyến 2.8, ngăn xếp 2.9. Không đổi tên tài nguyên cũ chỉ vì tên tệp có số bài.
- Khi tách bài, lập bảng chuyển theo chủ đề. Kiểm tra catalog, nhãn, tham chiếu trong cả 8 module, đoạn dịch, liên kết có fragment, thẻ chuyển bài, bộ đổi ngôn ngữ, menu và kiểm thử offline. Không thay số hàng loạt trong IP, lệnh, dữ liệu hoặc lịch sử phiên bản. Hiện có 43 bài, 53 trang mỗi ngôn ngữ, 107 trang gồm cả gốc.

## 2026-12-30 • V5.0.30 • Mục lục song ngữ, phương án A

- Chỉ một liên kết có aria-current="page". Dùng nền mint #e1f4ec và chữ 600, bỏ vạch trái và bóng để tránh nhấn quá nhiều. Tiêu đề module giữ độ đậm 700, tên bài thường 400. Hover nhẹ trên thiết bị có chuột. Giữ viền :focus-visible riêng cho bàn phím, kể cả trên bài hiện tại.
- Tách số bài và tiêu đề thành hai cột trong cùng một liên kết. Dòng tiếp theo của tên bài dài phải thẳng với tên bài. Giữ mục Tổng quan ở đầu hàng và vùng chạm tối thiểu 44 px trên mobile.
- Cố định tiêu đề và nút đóng trong vùng cuộn của mục lục. Khi mở trên mobile, mở lại module của bài hiện tại và căn bài vào giữa phần nhìn thấy nếu còn đủ chỗ. Không kéo trang nội dung hoặc giành lại vị trí khi người đọc đang duyệt module khác.
- Kiểm tra cả liên kết #map trên web và lớp .open trong bản offline. Thử hai ngôn ngữ, đầu và cuối danh sách, bài 2.4, màn hình hẹp, tên nhiều dòng, mở lại sau khi thu gọn và di chuyển bằng Tab.

## 2026-12-30 • V5.0.29 • Câu hỏi chuyển tiếp cuối bài

- Áp dụng cho hai ngôn ngữ trong 8 module. Chỉ đánh dấu câu hỏi thực sự dẫn sang nội dung sau. Giữ nguyên câu hỏi mở bài, bài tập và câu tự kiểm tra trong mục mở rộng. Không tự thêm câu hỏi khi bài đã kết thúc trọn ý.
- Đặt một đoạn p.lesson-bridge ngoài details, ngay trước điều hướng hoặc cuối khối .migrated. Viết lời dẫn ngắn bằng chữ thường, giữ tình huống đang học. Đặt câu hỏi chính trong span.bridge-question. Nếu ngữ cảnh đã đủ, chỉ cần câu hỏi. Không lặp tiêu đề bài sau hoặc thêm liên kết trùng với thẻ điều hướng.
- Dùng chung src/base.css. Nét vàng mảnh phân biệt câu chuyển ý với phần giải thích. Chỉ nhấn vừa câu hỏi, bỏ đường kẻ thừa phía dưới. Kiểm tra khi đóng và mở các mục, trên màn hình hẹp, bản offline và cả hai ngôn ngữ. Giữ tên TCP và UDP trên cùng một dòng trong thẻ dẫn sang bài 2.4.

## 2026-12-30 • V5.0.28 • Cổng, dịch vụ và quyền truy cập trong bài 2.3

- Giữ mạch Andy xem thời khóa biểu từ bài 2.2 sang 2.4 ở cả hai ngôn ngữ. Dùng school.example để so sánh cổng 443 và 8443 trên giấy. Tách bài thực hành trên máy Mac để người học không nhầm địa chỉ giả định với dịch vụ thật.
- Tiêu đề cần nêu rõ kết nối nào bị chặn. Trên cùng laptop của cô Mai, vẽ đường liền qua website trường ở cổng 443 và đường đứt bị chặn khi đi thẳng tới cơ sở dữ liệu ở cổng 5432. Tránh làm người đọc hiểu rằng trường chặn cả thiết bị.
- Phân biệt chương trình chờ kết nối trên máy, đường mạng qua tường lửa, quyền của người dùng trong ứng dụng và quyền của ứng dụng trong cơ sở dữ liệu. Nêu việc Andy và cô Mai được làm trước khi gọi tên Zero Trust và quyền tối thiểu. Một dòng LISTEN không chứng minh máy khác kết nối được.
- Khi kiểm tra, đối chiếu cổng, vai trò, chiều mũi tên, chú thích và văn bản thay thế của hai bản. Giữ nguyên lệnh và kết quả Terminal mẫu khi chỉ sửa lời giải thích. Kiểm tra bố cục trên điện thoại và liên kết sang bài liền kề.

## 2026-12-30 • V5.0.27 • Hạ tầng và vận hành trong Module 7 và 8

- Nối 6.4 với 7.1 lúc 8:55. Máy chủ B trả Phòng 20 cho kỳ thi Toán 101 lúc 9 giờ. Phòng 16 chỉ minh họa bản sao dữ liệu chưa cập nhật. A123 là mã phiên minh họa. Tách thông báo chia sẻ khỏi đề thi riêng ở 7.3–7.4.
- Nêu rõ cấu hình thay đổi giữa các ví dụ. Ở 7.2 mạng chặn Gallery trước cơ sở dữ liệu. Bài 8.1 giả lập yêu cầu tới cơ sở dữ liệu và bị từ chối quyền đọc. Không tự suy ra đường đi. Phân biệt danh tính đọc lịch với Role Kubernetes cùng tên exam-reader và tách namespace photos ở 7.4 khỏi school ở 7.5.
- Điểm thi 78 → 87 trên thang 100 độc lập với điểm bài tập ở Module 5. T17 là tài khoản, T18 là dấu vết đăng nhập, R9 nối các yêu cầu trong phiên, T42 theo lần ghi lúc 01:47. Cảnh báo Gallery lúc 02:00 không xác định người sửa điểm hay thời điểm phát hiện lần ghi. Đếm 18 học sinh riêng biệt, chưa đủ căn cứ để tính 19. Khôi phục 78 đã xác minh, giữ 68 đã duyệt.
- Kiểm tra ngưỡng nghiêm ngặt ở 8.1 (150 vượt 149, không vượt 150) và ngưỡng bao gồm giá trị bằng ở 8.5 (18, 12, 5). Đối chiếu tổng quan, hình, alt và nhãn biểu đồ SVG nội tuyến, mốc giờ, bộ lọc, thứ tự thao tác và nút đặt lại ở cả hai ngôn ngữ, trực tuyến và ngoại tuyến. Giữ nguyên khối lệnh và dữ liệu mô phỏng.

### Tô màu cú pháp trong cả tám module

- Bổ sung quy tắc định dạng V5.0.18 để tránh mã nguồn đơn sắc như script ở 3.4. Đánh dấu khối nguồn bằng `<pre><code class="language-bash syntax-dark">` trong HTML (đóng đủ hai thẻ). Dùng syntax-light trên nền sáng. Chọn bash, python, javascript, html, http, json hoặc yaml theo nội dung. Giữ thẻ và dấu đặc biệt dưới dạng văn bản đã escape, không chèn span màu thủ công. Cả hai ngôn ngữ dùng cùng lựa chọn.
- Tô màu bằng Prism khi dựng trang để dùng được ngoại tuyến. Với heredoc của bài học, PY chứa Python, END chứa Bash. Giữ nguyên từng ký tự, dấu nhắc, khoảng trắng, xuống dòng và nội dung sao chép. Tách mã nguồn khỏi phiên Terminal có cả lệnh và kết quả. Giữ màu lệnh, đầu ra, chú thích và định dạng kỹ thuật nội dòng hiện có.
- Khi thêm ngôn ngữ hoặc mẫu mới, cập nhật bộ tô màu và kiểm tra song ngữ. Kiểm tra script 3.4, Python nhúng, nền sáng 5.3, mã HTML hiển thị như chữ và khối dài trên điện thoại. So sánh textContent trước và sau, kiểm tra độ tương phản, cuộn ngang trong khối và kết quả trên Pages lẫn bản ngoại tuyến.

## 2026-12-30 • V5.0.26 • Từ đăng nhập đến đổi phòng thi ở Module 5 và 6

- Đọc liền 4.5, 5.1–5.4, 6.1–6.4 và 7.1. Andy có mã học sinh 12345. A123 là mã phiên mẫu của Andy trong 5.2 và được cấp lại khi Andy đăng nhập đầu tiên trên máy chủ mới ở 5.3. A124 là phiên của giáo viên đăng nhập thứ hai. Không dùng điểm 100 khi thang điểm là 10. Đối chiếu điểm Toán 9/10, Khoa học 8/10 và điểm Toán sau khi giáo viên sửa 10/10.
- Tách quyền của Calendar App khỏi tài khoản học sinh. Phòng 12 ở 5.4 là tiết học. Kỳ thi Toán 101 lúc 9 giờ bắt đầu ở Phòng 8, chuyển sang 16 rồi 20. Phòng 12 chỉ có 20 chỗ nên không đủ cho kỳ thi 40 người. Kỳ thi Khoa học 102 của Mia vẫn ở Phòng 9. Đối chiếu tài khoản maths, science ở 6.2 với T17, T22 ở 6.4.
- Phân biệt việc lưu phòng, xem trước và đăng thông báo. Mã N42 chỉ yêu cầu đăng bị từ chối. Tình huống lưu rồi hiển thị ở 6.3 là giả định riêng. Mỗi ca kiểm thử ở 6.4 khởi đầu từ phòng 16 và 9, độc lập với lịch hiện hành ở 7.1. Khi sửa kiểm tra hình, alt, mã lệnh, kết quả, liên kết và bản ngoại tuyến Việt–Anh để tránh thay đổi trạng thái ngầm.

## 2026-12-30 • V5.0.25 • Thông báo thi trong Module 4

- Nối bài 3.5 với 4.1 bằng bản sao notice.txt của cô Mai. Trường gửi thông báo, Andy xác nhận giờ thi EXAM: 9 AM ở 4.1 và 4.2. Phân biệt minh họa mã hóa khóa công khai và thỏa thuận khóa trong TLS.
- Ở 4.3 và 4.4 chỉ băm hoặc ký đúng chuỗi Room 12. Room 13 là bản sao chưa xác minh. Tệp exam.txt và khóa trong thư mục tạm chỉ dùng để thực hành. Giữ nguyên dữ liệu lệnh để kết quả vẫn đối chiếu được.
- Ở 4.5 school.example là trường giả định. Lịch chính thức vẫn ghi Phòng 12. Không coi TLS là bằng chứng lịch còn mới. Chỉ dùng Harvard cho ví dụ chứng chỉ và quan sát thật. Đối chiếu hình, alt, chú thích, Terminal và bước chuyển sang đăng nhập ở 5.1 cho cả hai ngôn ngữ.

## 2026-12-30 • V5.0.24 • Ví dụ xuyên suốt Module 2 và 3

- Mở rộng quy tắc bài 2.4. Andy xem thời khóa biểu để tìm phòng thi rồi lưu trên laptop dùng chung. Khi chuyển sang Harvard hoặc Harvard Dataverse, giải thích mục đích quan sát dịch vụ thật để tránh nhầm với hệ thống của trường. Giữ bài thực hành và ví dụ ngân hàng để đối chiếu.
- Cô Mai (UID 502) sở hữu notice.txt. Andy (UID 501) chỉ đọc qua nhóm staff (GID 20). Quyền vào phòng và quyền trên máy độc lập. Trong bài thực hành 3.3 người học tự tạo tệp và đóng vai chủ sở hữu.
- Phân biệt notice.sh ở 3.4 chỉ in lời nhắc với dịch vụ ở 3.5 dùng notice-reader để đọc notice.txt. Kiểm tra lời kể, kết quả lệnh, hình tổng quan và ba hình 3.1, 3.4, 3.5 cùng nhau để tránh gán nhầm quyền hay hành vi cho chương trình. Đối chiếu alt và chú thích Việt, Anh, kiểm tra điện thoại và bản ngoại tuyến.

## 2026-12-30 • V5.0.23 • TCP và UDP trong bài 2.4

- Giữ mục tiêu của Andy từ 2.1 đến 2.5 là xem thời khóa biểu. Tệp lịch và bộ đếm người xem minh họa hai nhu cầu trên cùng trang. Bộ đếm nhận UDP là giả định để so sánh, không phải mô tả cách trình duyệt nhận dữ liệu trực tiếp từ UDP.
- Cả hai ngôn ngữ dùng thứ tự đến 1, 3, 2 với các giá trị tương ứng 24, 21, 27. Ứng dụng giữ 21 vì bản 3 mới nhất. Số thứ tự bản tin do ứng dụng đặt khác với vị trí byte của TCP. Đặt hình giải thích sau câu hỏi trong Kiểm tra suy luận.
- Dùng s24-late.svg cho dữ liệu đến muộn và s24-loss.svg cho dữ liệu bị mất. Chỉ vẽ truyền lại trong tình huống mất. Giữ hai hình bắt tay TCP và HTTPS. Khi sửa, kiểm tra 2.3 về cổng, 2.5 về logo và 2.8 về UDP. Giữ liên kết cũ và kiểm tra cả hai ngôn ngữ trên điện thoại và bản ngoại tuyến.

## 2026-12-30 • Quy tắc chọn ví dụ sau khi rà soát V5.0.22

Áp dụng khi viết, dịch hoặc sửa nội dung ở cả tám module. Mục này mở rộng quy tắc Module 1 của V5.0.17. Đây là hướng dẫn biên tập, không phải thông báo đã sửa các bài.

### Chọn tình huống trước khi viết

- Đọc tổng quan module, cuối bài trước và đầu bài sau. Ghi một câu trả lời cho ba câu hỏi. Ai đang làm gì? Với dữ liệu nào? Người học cần dự đoán điều gì? Tái sử dụng nhân vật, nhiệm vụ và dữ liệu đã có nếu chúng giải thích được khái niệm.
- Theo cùng tình huống từ mở bài qua Khám phá ý chính, Điều tra, Kiểm tra suy luận đến Kỹ sư. Phần Điều tra cho người học quyết định dựa trên dữ kiện đã có. Phần đáp án giải thích đúng quyết định đó. Phần Kỹ sư có thể cho thấy cơ chế bên trong hệ thống hoặc ứng dụng thực tế đã được giới thiệu.
- Khi so sánh, cố định sự kiện đầu vào và chỉ rõ điểm khác biệt cần quan sát. Nếu phần 2 đến muộn, đừng mô tả nó như đã mất. Nếu muốn dạy cả hai, đặt hai câu hỏi riêng. Phân biệt hành vi giao thức với lựa chọn của ứng dụng.
- Dùng phép ví von ngắn khi cần giải thích điều khó nhìn thấy. Nêu vật nào tương ứng với thành phần nào rồi quay lại câu chuyện chính. Đừng yêu cầu người học nhớ một dàn nhân vật mới để giải bài tập. Ví dụ đối chứng có mục đích như ngân hàng ở Module 1 được giữ.
- Khi chuyển sang dữ liệu thật, bài thực hành độc lập hoặc bộ dữ liệu được đặt lại, báo trước điều gì thay đổi và vì sao. Phân biệt trường giả định, miền minh họa school.example, quan sát thực tế trên harvard.edu và dữ liệu giả lập cục bộ. Không gán tài khoản, phòng thi hay sự cố giả định cho một tổ chức thật.

### Mạch ví dụ ưu tiên

| Module | Điểm tựa để viết tiếp |
| --- | --- |
| 1 | Nhật ký giấy → nhật ký trực tuyến → quyền sửa trang hình mèo. Dùng ngân hàng để áp dụng lại cùng nguyên tắc ở phần Kỹ sư. |
| 2 | Andy xem thời khóa biểu trên website trường. Dùng ví dụ công khai cho các bước quan sát DNS, TLS, HTTP và tuyến mạng khi cần. |
| 3 | Andy dùng máy tính chung, chạy chương trình và đọc thông báo. Giữ quan hệ giữa tài khoản, tiến trình và quyền trên tệp. |
| 4 | Bảo vệ thông báo thi, kiểm tra bản sao và xác minh nguồn. Phân biệt bản sao ghi Phòng 13 với quyết định đổi phòng chính thức. |
| 5 | Andy đăng nhập, dùng phiên, xem điểm và chia sẻ lịch. Tách danh tính học sinh, giáo viên và ứng dụng lịch. |
| 6 | Giáo viên đổi phòng thi Toán của Andy. Phân biệt kỳ thi Khoa học của Mia, yêu cầu bị từ chối và thay đổi đã lưu. |
| 7 | Andy tra phòng thi. Theo dõi Exam App và Gallery qua các lớp hạ tầng. |
| 8 | Cảnh báo Gallery và thay đổi điểm của Andy là hai dấu vết cần đối chiếu. Không suy ra thủ phạm từ tên tài khoản hoặc thời điểm gần nhau. |

### Kiểm tra trước khi bàn giao

1. Đọc liền các đoạn mở đầu, câu hỏi, đáp án và bước chuyển bài. Nếu bất chợt phải giải thích một bối cảnh mới, thử thay bằng ví dụ sẵn có. Nếu vẫn cần đổi, thêm một câu chuyển có lý do.
2. Đối chiếu bản Việt và Anh về vai trò, thời điểm, đơn vị, tên tệp, mã phiên, số phòng, trạng thái trước và sau. Phân biệt hai sự kiện độc lập có cùng số hiệu. Nêu rõ nếu lab khởi động lại từ trạng thái ban đầu.
3. Kiểm tra cả tổng quan, mục lục, hình, nhãn trong hình, alt, caption, lệnh, kết quả mẫu và lab tương tác. Không sửa dữ liệu quan sát thực tế chỉ để khớp truyện. Đánh dấu phần chưa kiểm chứng.
4. Khi đổi ví dụ, liệt kê bài trước và sau cần đối chiếu, lý do giữ từng ngoại lệ và những tài sản cần cập nhật ở cả hai ngôn ngữ. Không tự đổi liên kết, phát hành hay triển khai khi chỉ được yêu cầu rà soát.

## 2026-12-30 • V5.0.22 • Chú thích hình và hướng dẫn thực hành

Áp dụng cho cả 8 module tiếng Việt và tiếng Anh. Người học cần phân biệt hướng dẫn trước khi chạy lệnh với lời giải thích kết quả sau khi đọc.

- Chỉ thêm chú thích khi giúp đọc hình, hiểu ký hiệu hoặc biết điều kiện của kết quả mẫu. Giữ alt riêng theo ngôn ngữ. Hình kể chuyện hoặc hình đã được giải thích đầy đủ có thể đứng riêng.
- Dùng một figcaption ở cuối figure cho sơ đồ hoặc kết quả Terminal. Căn trái, chữ nghiêng 14px, độ đậm 400, chiều cao dòng 1.5, màu #536B65. Cách hình hoặc khối lệnh 8px và đặt lề dưới figure 20px. Giữ nguyên định dạng kỹ thuật bên trong.
- Ưu tiên một đến hai câu. Bỏ nhãn lặp như “Cửa sổ Terminal mẫu” và dấu giữa dùng để ghép nhãn. Giữ nguồn, ngày ghi, điều kiện, phần bị lược bỏ và các giới hạn của ví dụ dù cần thêm câu.
- Đặt hướng dẫn thao tác ở đầu figure bằng figcaption.lab-step, chữ đứng. Dùng span cho tên cửa sổ Terminal 1 hoặc Terminal 2. Giữ số cửa sổ và thứ tự thao tác để người học không chạy nhầm lệnh.
- Chạy test-editorial.mjs với thư mục dist của bản trước để so sánh hình và khối lệnh. Kiểm tra cả hai ngôn ngữ ở 320, 390 và 1280px, nhất là hình có lề nội tuyến, kết quả Terminal dài và các bài dùng hai cửa sổ.

## 2026-12-30 • V5.0.21 • Minh họa TLS trong bài 2.2

- Chèn từng sơ đồ ngay sau phần giải thích tương ứng. Theo thứ tự, trình duyệt kiểm tra chứng chỉ, máy chủ ký, trình duyệt xác minh chữ ký, rồi so sánh hai lần bắt tay. Giữ nguyên văn bản và cấu trúc đóng mở để người học tự chọn mức độ chi tiết.
- Dùng chung SVG với nhãn tiếng Anh ngắn và viết alt riêng cho từng ngôn ngữ. Dùng nền ngà, nét xanh đậm, chữ Caveat và khoảng cách như hình DNS/TLS. Giữ cùng biểu tượng cho cùng khái niệm để dễ theo dõi giữa các hình. Khóa công khai màu bạc hà, khóa riêng màu vàng, chữ ký màu xanh lam. Kết quả cần cả chữ và ký hiệu để đọc được khi khó phân biệt màu.
- Phân biệt chữ ký của CA trên chứng chỉ với chữ ký của máy chủ cho lần bắt tay. Giữ khóa riêng ở phía máy chủ. Khi minh họa việc dùng lại chữ ký, giữ nguyên chứng chỉ và chữ ký A, thay bản ghi bắt tay. Không vẽ chữ ký như thao tác mã hóa.
- Kiểm tra thứ tự hình, nhãn, alt, đường dẫn khi xuất Pages và hiển thị ngoại tuyến. Mở cả hai bản ở chiều rộng 320 và 390 px, kiểm tra chữ không bị cắt và hình không tràn ngang. Đối chiếu văn bản với bản trước khi chỉ thay đổi minh họa.

## 2026-12-30 • V5.0.20 • Giảm các dòng in đậm liền nhau

Áp dụng cho 8 module ở cả hai ngôn ngữ. Khi mở một mục trên điện thoại, người đọc cần nhận ra ngay đâu là nhãn và đâu là nội dung.

- Giữ nhãn ngắn theo V5.0.19 ở độ đậm 600. Viết câu dẫn bằng chữ thường ở độ đậm 400. Nếu câu dẫn và tiêu đề đầu tiên cùng giới thiệu một ý, gộp thành một câu hoặc đi thẳng vào nội dung. Đọc lại từng trường hợp để giữ đủ ý.
- Ví dụ ở 2.2, sau “Kỹ sư” chỉ cần một câu dẫn trước khung xanh. Trong khung, nhấn DNS và TLS ở đầu hai ý để người học dễ so sánh. Tránh thêm một tiêu đề “Ghi nhớ” ngay trước khung.
- Quy tắc này thay thế yêu cầu in đậm tên giao thức của V5.0.18. Lớp `.tech-protocol` kế thừa kiểu chữ xung quanh. Chỉ nhấn từ khóa có chủ đích. Giữ định dạng địa chỉ, tên miền và lệnh.
- Giữ tiêu đề phân chia nội dung dài, số bước, điều kiện thiết bị, cảnh báo an toàn, hình và kết quả Terminal. Tránh giảm độ đậm đồng loạt bằng CSS trên toàn trang.
- Sau khi dựng, chạy `node scripts/test-editorial.mjs` và `node scripts/test-technical-text.mjs`. Có thể truyền thư mục dist bản trước cho test đầu để đối chiếu hình và khối lệnh. Mở thử các mục trên điện thoại ở cả hai ngôn ngữ, kiểm tra nhãn, câu dẫn, khung màu và các bước thực hành.

## 2026-12-30 • V5.0.19 • Tiêu đề và điều hướng cuối bài

Áp dụng cho cả 8 module bằng tiếng Việt và tiếng Anh. Mục này thay thế ghi chú của V5.0.18 về trạng thái đề xuất của điều hướng cuối bài. Các quy tắc định dạng kỹ thuật vẫn có hiệu lực.

### Biên tập tiêu đề

- Mỗi tiêu đề diễn đạt một ý. Dùng câu hỏi cho vấn đề cần tìm hiểu, động từ cho thao tác. Ưu tiên một hoặc hai dòng trên điện thoại. Cho phép xuống dòng tự nhiên để giữ đủ nghĩa.
- Dùng các nhãn “Khám phá ý chính”, “Điều tra”, “Kỹ sư” và “Kiểm tra suy luận” tương ứng với “Reveal the idea”, “Investigator”, “Engineer” và “Check your reasoning”. Chuyển câu hỏi dẫn nhập có giá trị vào phần mở rộng. Giữ cấu trúc riêng của bài thực hành.
- Nếu một bài có nhiều hoạt động cùng vai trò, dùng câu hỏi hoặc tên việc cần làm cho các mục bổ sung. Người đọc cần phân biệt được các mục khi chúng đang đóng.
- Đặt thông tin tùy chọn, yêu cầu thiết bị và bài liên quan ở đầu phần mở rộng nếu cần. Giữ cảnh báo, điều kiện và chỉ dẫn thực hành. Ví dụ ở 2.2, giữ ghi chú về Module 4 bên trong hai phần đọc thêm.
- Dùng “1. Mở Terminal” cho bước có thứ tự. Dấu giữa “·” phù hợp cho số bài trên thẻ điều hướng hoặc thông tin kèm theo như thời gian bản ghi. Tránh ghép nhãn và câu hỏi vào một tiêu đề bằng dấu câu. Không thay dấu hàng loạt trong lệnh, log, dữ liệu, địa chỉ hoặc chú thích hình.

### Điều hướng

- Dùng chung `src/components/LessonFooter.astro` và thứ tự trong `src/catalog.ts`. Mỗi trang có một thẻ chuyển tiếp màu teal trong luồng đọc. Không thêm liên kết “Tiếp” trùng ở cuối nội dung. Giữ câu hỏi chuyển ý và liên kết tham khảo có giá trị học tập.
- Khi kết thúc module, thẻ dẫn đến tổng quan module tiếp theo. Khi hết khóa, thẻ trở về mục lục. Không tạo liên kết đến module dự kiến. Các liên kết phụ có vùng nhấn cao tối thiểu 44 px. Giữ tên truy cập đầy đủ khi rút gọn chữ trên màn hình nhỏ.
- Kiểm tra cả hai ngôn ngữ, kể cả trang đầu, hướng dẫn, tổng quan, bài cuối module và cuối khóa. Kiểm tra bằng bàn phím, mục lục trên mobile, liên kết trong bản offline và đường dẫn GitHub Pages.
- Sau khi dựng trang, chạy `node scripts/test-editorial.mjs`. Có thể truyền thêm đường dẫn tới thư mục dist của bản trước để đối chiếu khối Terminal, hình minh họa và số mục mở rộng. Bài có thay đổi tiêu đề có chủ đích cần kiểm tra riêng phần nội dung giữ nguyên thay vì yêu cầu toàn bộ HTML phải trùng khớp.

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

## 2027-01-01 · V5.0.59 · DNS 2.3 (VI/EN)

- Tách tên cần tra khỏi URL. Dùng tình huống chuyển máy chủ trường để suy luận về cache và TTL. Phân biệt khả năng với nguyên nhân đã xác nhận.
- So sánh hai truy vấn nslookup qua router và Google Public DNS, đặt hình danh bạ giữa hai mẫu. Phần Kỹ sư có sơ đồ resolver dùng lại laptop của 2.5 và ví dụ dig thu gọn. Dùng giới hạn hình và kiểu Terminal chung.
- Kiểm tra cả hai ngôn ngữ bằng build, test:pages, test-technical-text và smoke-pages. Đối chiếu lệnh, địa chỉ, TTL, thứ tự hình và độ rộng Terminal ở 320, 390 và 1280 px. Kết quả DNS là mẫu minh họa.

### 2027-01-01 · V6.0.5 · Bài 9.4 song ngữ
Dùng lại A01 và nơ-ron mặc định của 9.3 làm N1. So sánh thay đổi giờ với ngắt đóng góp từ N2 để phân biệt đầu ra trung gian và trọng số kết nối. Nêu cấu hình một nơ-ron tương đương, tránh suy diễn mạng lớn hơn chính xác hơn. Kiểm tra bằng scripts/check-network.mjs trong hai bài kiểm thử web và offline, gồm A–D, ranh giới 05:00, bàn phím, đổi trọng số và làm lại.

### 2027-01-01 · V6.0.6 · Bài 9.5 song ngữ
Giữ hàm bước và hai nơ-ron ẩn của bài 9.4, dùng quy tắc Perceptron cho hai trọng số đầu ra. Đặt minh họa gradient descent trên đường cong riêng để tránh suy diễn rằng mạng đang lấy đạo hàm qua hàm bước. Chỉ dùng F để đánh giá. Kiểm tra scripts/check-training.mjs trên web và offline, đối chiếu loss, trọng số, mẫu F, nút làm lại và ba tốc độ trên đường cong.

### 2027-01-01 · V6.0.7 · Bài 9.6 song ngữ
Dùng bộ tách khớp dài nhất và bảng xác suất cục bộ để học offline, giữ khoảng trắng trong token và tách dấu chấm khỏi tín hiệu kết thúc. Câu mẫu tự nhiên theo từng ngôn ngữ, cùng ID cho cùng token. Kiểm tra scripts/check-tokens.mjs trên web và offline gồm mã, khoảng trắng, ký tự ngoài từ vựng, chọn thủ công, lấy mẫu, quay lại và kết thúc.

### 2027-01-01 · V6.0.8 · Bài 9.7 song ngữ

- Giữ bốn lựa chọn của 9.6 để so sánh xác suất trước và sau khi thêm nhật ký. Tách bằng chứng ghi điểm khỏi lời kể và yêu cầu đọc bị từ chối.
- Bốn sơ đồ mỗi ngôn ngữ. Hai mô phỏng ngoại tuyến cho thấy thay đổi nguồn và giới hạn ngữ cảnh có thể ảnh hưởng đến câu trả lời. Kiểm tra bằng scripts/check-context.mjs trong cả hai bộ test điều hướng.
- Tham khảo https://developers.openai.com/api/docs/guides/conversation-state và https://developers.openai.com/api/docs/guides/token-counting về lịch sử và ngân sách token. Chính sách bỏ tin cũ là lựa chọn của mô phỏng.

### 2027-01-01 · V6.0.9 · Bài 9.8 song ngữ

- Kết thúc Module 9 bằng việc phân biệt mâu thuẫn với thiếu bằng chứng trong tình huống của 9.7. Giữ hai mốc nhật ký và chuyển sang tìm tài liệu ở Module 10.
- Bốn sơ đồ mỗi ngôn ngữ, hai mô phỏng và biểu đồ Temperature ngoại tuyến. Tính bảng và thanh từ cùng phân bố để tránh sai lệch do làm tròn. Kiểm tra bằng scripts/check-claims.mjs trong bộ test web và offline.
- Tham khảo https://openai.com/index/why-language-models-hallucinate/ về câu trả lời thiếu căn cứ.

### 2027-01-02 · V6.0.10 · Bối cảnh và số liệu trong bài 9.1
Bổ sung quy tắc ở mục 4 AGENTS.md để người đọc xác định được vai trò của mỗi thành phần và căn cứ của mỗi con số. Tách Gallery, dịch vụ lưu ảnh, giám sát A/B và chức năng thông báo. Giữ ba bản ghi gốc, thêm phép thử cùng số đếm để kiểm chứng ảnh hưởng của tài khoản. Đối chiếu A01 với 9.2, kiểm tra ngưỡng, làm lại và bàn phím trong scripts/check-alert-lab.mjs ở cả hai ngôn ngữ, web và offline.

### 2027-01-02 · V6.0.11 · Tinh gọn bài 9.1
Thay bài tập hai giai đoạn ở V6.0.10 bằng một số đếm chung cho A01 và A02. Hai tài khoản đủ để chỉ ra vai trò của lịch sử, nên bỏ A03. Nêu định nghĩa AI trước, chuyển huấn luyện và suy luận sang Kỹ sư. Đặt ngưỡng mô phỏng trong mục thu gọn, giữ cách tìm ngưỡng cho 9.2. Bổ sung quy tắc chọn ví dụ tối giản ở mục 4 AGENTS.md. Đối chiếu hai bản và kiểm tra mốc 8, 145, 150, bàn phím và làm lại bằng scripts/check-alert-lab.mjs trên web và offline.

### 2027-01-02 · V6.0.12 · Bài 9.2 song ngữ
Tập trung vào thử ngưỡng và đếm lỗi. Giữ mốc giờ trong hồ sơ, chỉ cho mô hình thấy số đếm. Bỏ phần giải thích lặp về quyền đọc ảnh, hiển thị kết quả bằng lời thay cho JSON. So sánh 3, 8, 15, 20 và minh họa từng ngưỡng 0–25. Kiểm tra với scripts/check-threshold-lab.mjs trên web và offline, gồm tạm dừng, làm lại, ngưỡng hòa và bản ghi 100. Cảnh báo nhầm ở 9 lần dẫn sang mẫu A bài 9.3.
