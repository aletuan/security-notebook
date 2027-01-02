# Security Notebook · Hồ sơ tình huống học tập

Mốc V5.0.52. Tài liệu cho người viết và agent. Hồ sơ khởi tạo ở V5.0.35, cập nhật theo bài song ngữ và lịch sử biên tập, không phải bài đọc mới cho học sinh. `../src/catalog.ts` xác định số bài hiện hành. Kiểm tra bài tiếng Việt và tiếng Anh trước khi sửa một chi tiết, nhất là khi tên hoặc số được sử dụng lại. Khi có thay đổi có chủ đích, cập nhật hồ sơ và quyết định liên quan cùng source.

## Mô hình xuyên suốt

| Module | Nhiệm vụ | Bối cảnh chuyển tiếp |
| --- | --- | --- |
| 1 | Bảo vệ nhật ký và trang hình mèo | Nhật ký giấy → ứng dụng trực tuyến → chỉnh quyền và kiểm tra yêu cầu. Ngân hàng là ví dụ vận dụng cùng nguyên tắc. |
| 2 | Andy tải/xem thời khóa biểu | IP → DNS → HTTPS → cổng → TCP/UDP → HTTP → API → định tuyến → ngăn xếp. Quan sát công khai khi cần. |
| 3 | Andy dùng laptop chung | Tài khoản, tiến trình, quyền trên tệp thông báo, script, dịch vụ giới hạn quyền. |
| 4 | Kiểm tra thông báo thi | Mã hóa, khóa, băm, chữ ký, kết nối TLS. |
| 5 | Đăng nhập và xem điểm | Xác thực, phiên, phân quyền, chia sẻ lịch qua Calendar App. |
| 6 | Giáo viên đổi phòng thi | Kiểm tra đầu vào, phân quyền đối tượng, bản xem trước thông báo, log và test. |
| 7 | Andy tìm phòng thi | Exam App, Photo Gallery, mạng, container, Kubernetes, secrets. |
| 8 | Mei điều tra sự cố | Cảnh báo Gallery, lần ghi điểm, phạm vi ảnh hưởng, khôi phục và rút kinh nghiệm. |

## Quy ước chung

- Trường là giả định. Andy và Mia là học sinh; cô Mai là giáo viên. Giáo viên Toán, Khoa học và Calendar App có quyền riêng tùy bài. Mei là kỹ sư trực. Không gán những nhân vật, lịch, điểm, quyền và sự cố này cho một tổ chức thật.
- `school.example` minh họa trên giấy/lab. `harvard.edu` và Harvard Dataverse là dịch vụ công khai dùng cho quan sát DNS, TLS, HTTP, API hoặc tuyến mạng khi cần. Ghi rõ kết quả thực tế có thể đổi; không coi số IP/giấy chứng chỉ mẫu là giá trị cố định. Ví dụ ngân hàng ở Module 1 áp dụng cùng nguyên tắc bảo mật, có bối cảnh riêng.
- Dữ liệu mô phỏng cục bộ không phải dữ liệu học sinh thật. Các lần reset lab, bài tập đối chứng và quan sát dịch vụ thật có phạm vi độc lập; không suy ra trạng thái của bài khác từ một bản ghi đơn lẻ.
- Dùng cùng tên tệp, mã, số phòng, đơn vị, thời điểm, thứ tự và đường dẫn trong cả hai ngôn ngữ, sơ đồ và output mẫu. Khi cần đổi ngữ cảnh, thêm câu chuyển và nêu rõ mục đích.

## Module 1 · Nhật ký và ngân hàng (1.1–1.6)

| Bài | Tình huống cần giữ |
| --- | --- |
| 1.1–1.3 | Nhật ký giấy trong ngăn kéo. Một trang có mèo đeo kính được chụp/chia sẻ; ngăn kéo không khóa ở ví dụ rủi ro. Sau bữa tiệc, lắp khóa, cảm biến và giữ bản sao để minh họa phòng ngừa, phát hiện, khôi phục. |
| 1.4 | Chuyển nhật ký sang ứng dụng trực tuyến; trang hình mèo vẫn là điểm tựa. Giải thích phòng thủ nhiều lớp. |
| 1.5–1.6 | Chia sẻ trang hình mèo rồi đổi quyền của bạn sang chỉ đọc. Yêu cầu từ tab cũ giúp phân biệt ranh giới tin cậy, xác thực, phân quyền, kiểm tra hợp lệ. |
| Kỹ sư | Ngân hàng là ví dụ đối chứng. Dùng đúng giao dịch, hạn mức và kết quả đã có trong từng bài, không đưa dữ liệu ngân hàng sang truyện trường học. |

## Module 2 · Địa chỉ và website trường (2.1–2.11)

| Bài hiện hành | Dữ kiện |
| --- | --- |
| 2.1 IP nội bộ | Andy in thời khóa biểu từ laptop `192.168.1.10` tới máy in `192.168.1.12`. Điện thoại `192.168.1.11`, router `192.168.1.1`. Với mặt nạ `255.255.255.0`, so sánh với `192.168.2.10`. Ở trường laptop có thể nhận `10.0.0.24`. Ping tới router chỉ kiểm tra đường nội bộ. |
| 2.2 Ra Internet | Andy tải thời khóa biểu, mẹ đọc thông báo trên điện thoại. Router giữ thông tin từng kết nối qua NAT. Gateway `192.168.1.1`, IP công cộng nhà `203.0.113.25`, IP trường `192.0.2.10`. Hai địa chỉ sau chỉ để minh họa. So sánh tuyến mặc định và IP mà ipify thấy. |
| 2.3 DNS | `school.example` đổi từ `192.0.2.10` thành `192.0.2.20` trong bài giấy. Đổi lúc 8:00, bản ghi lưu từ 7:59 với TTL 600 giây có thể còn đến 8:09. Hai mẫu nslookup cho `harvard.edu` hỏi router 192.168.68.1 và Google 8.8.8.8, cùng nhận 192.0.66.20. Mẫu dig riêng có TTL 300 giây. Dữ liệu thực tế có thể khác. |
| 2.4 HTTPS | Trình duyệt xác minh tên miền và bằng chứng mới của máy chủ. Chữ ký CA trên chứng chỉ khác chữ ký máy chủ cho lần bắt tay. Khi minh họa dùng lại chữ ký, giữ chứng chỉ/chữ ký A, thay transcript. Đọc chứng chỉ trong Điều tra. TLS chi tiết ở Module 4. |
| 2.5 Cổng và dịch vụ | Website công khai HTTPS cổng 443; 8443 là ví dụ dịch vụ khác của trường. Andy mở được trang đăng nhập, ứng dụng vẫn kiểm tra quyền xem điểm. Dẫn đến bài 2.10 cho tình huống cô Mai. Phân biệt LISTEN, mạng cho phép, xác thực và quyền. Trên Mac, node lắng nghe ở *:3000 và Python ở 127.0.0.1:8000. Mẫu mạng nhà riêng có gateway 192.168.68.1 trên en0, TCP 80 và 443 mở từ Mac. Không suy ra dịch vụ thật hoặc khả năng truy cập từ Internet. |
| 2.6 TCP/UDP | Andy tải thời khóa biểu, bộ đếm người xem giả định dùng UDP để minh họa. Bản tin đến 1, 3, 2 với giá trị 24, 21, 27. Giữ 21 vì bản 3 mới hơn. Phân biệt số thứ tự bản tin do ứng dụng đặt với vị trí byte TCP. Đến muộn và mất là hai trường hợp riêng; không vẽ truyền lại cho tình huống chỉ đến muộn. Mẫu netstat trên Mac 192.168.68.109 có hai dòng TCP ESTABLISHED và hai dòng UDP để trống trạng thái. Không gán các dòng này cho website trường. |
| 2.7 HTTP | Logo bị mất trong khi thông tin môn, giờ, phòng còn đủ. Mỗi tài nguyên có yêu cầu/phản hồi riêng. |
| 2.8 API/JSON | Ứng dụng lịch đọc mẫu JSON của trường với subject Maths, room 12, time 09:00. Harvard Dataverse là quan sát dịch vụ thật khi được dùng để minh họa. |
| 2.9 Định tuyến | Andy ở nhà và máy chủ trường ở mạng khác; router chọn next hop. Router A ưu tiên B (10) và có thể chuyển qua C (20) khi tuyến qua B hỏng. Traceroute thật là kết quả mẫu, không suy ra tuyến cố định. |
| 2.10 Tường lửa | Andy xem điểm của mình, cô Mai sửa điểm Toán của học sinh mình phụ trách. Cả hai dùng website qua HTTPS 443. Chỉ máy chủ ứng dụng điểm tới CSDL qua TCP 5432. Chặn laptop kết nối trực tiếp. Khi khôi phục chỉ mở lại đường từ ứng dụng. Ví dụ ngân hàng là tình huống vận dụng riêng. |
| 2.11 Ngăn xếp | Ghép các lớp trong hành trình lấy lịch; quan sát Harvard từ Hà Nội là trường hợp công khai riêng. |

V5.0.52 thêm s28b cho bài 2.10. Ngăn xếp mạng 2.11 giữ s29. Sơ đồ mạng trường đặt tại s28b/#school-records.

V5.0.51 giữ URL s21 cho mạng nội bộ, thêm s21b cho 2.2. Các URL s22–s29 vẫn trỏ đến cùng chủ đề, khi đó mang số 2.3–2.10.

Lưu ý chỉ mục lịch sử: trước V5.0.31, nội dung DNS/IP chung ở 2.1; 2.2–2.8 cũ chuyển thành 2.3–2.9. Không đổi tên file art chỉ vì số cũ còn trong tên. Giữ sơ đồ s24-late.svg/s24-loss.svg của bài TCP/UDP hiện tại 2.6. Tra cứu ID theo catalog thay vì theo tiêu đề lịch sử.

## Module 3 · Máy tính chung (3.1–3.5)

- Andy và Mia dùng tài khoản riêng trên laptop chung. 3.3: cô Mai UID 502 sở hữu `notice.txt`; Andy UID 501 đọc qua nhóm `staff` GID 20. Quyền vào phòng và quyền hệ điều hành là hai việc riêng. Lab dùng file mới do học sinh sở hữu; không đổi quyền trên notice.txt thật.
- 3.2: tiến trình cùng đọc dữ liệu không mặc nhiên đọc được bộ nhớ riêng của nhau; ví dụ tiến trình/shell thật là quan sát tại một thời điểm. Không suy ra quan hệ sống/chết giữa chương trình chỉ từ snapshot.
- 3.4: `notice.sh` chỉ in lời nhắc môn Sinh học. 3.5: dịch vụ `notice-reader` đọc `notice.txt` với quyền giới hạn. Giữ hành vi khác nhau giữa script và dịch vụ.
- Kết nối sang 4.1: thông báo của cô Mai được gửi cho Andy, Andy không có quyền sửa bản gốc.

## Module 4 · Thông báo thi (4.1–4.5)

- 4.1–4.2: chuỗi `EXAM: 9 AM`, ví dụ mã hóa dùng khóa chung hoặc cặp khóa bất đối xứng được phân biệt với thỏa thuận khóa trong TLS.
- 4.3–4.4: chỉ băm/ký đúng chuỗi `Room 12`. `Room 13` là bản sao chưa xác minh, chưa có bằng chứng trường đổi phòng. File `exam.txt` và khóa trong thư mục tạm dành cho lab.
- 4.5: website trường giả định giữ thông báo Phòng 12. TLS xác minh kênh, không chứng minh thông báo mới nhất. Harvard dùng cho quan sát chứng chỉ và thực hành thật, không phải trường của Andy. Giữ lệnh và kết quả đã ghi khi sửa diễn giải.

## Module 5 · Danh tính và quyền (5.1–5.4)

- Andy có mã học sinh 12345. Ở 5.2, A123 là phiên của Andy. 5.3 khởi động máy chủ lab mới; A123 được cấp lại cho Andy đăng nhập đầu tiên, A124 cho giáo viên đăng nhập thứ hai. Mã là minh họa, không phải token thật.
- Điểm Toán 9/10, Khoa học 8/10. Giáo viên phụ trách có thể sửa Toán thành 10/10 trong ca hợp lệ. Không dùng thang 100 ở đây; thang 100 xuất hiện trong tình huống độc lập của Module 8.
- Calendar App có quyền truy cập riêng, học sinh không cần đưa mật khẩu trường cho app. Phòng 12 trong 5.4 là tiết học, không đồng nhất với phòng thi toán 101 của Module 6.

## Module 6 · Đổi phòng thi (6.1–6.4)

| Dữ kiện | Phạm vi |
| --- | --- |
| Toán 101, 9 giờ, 40 người | Phòng 8 ban đầu, chuyển sang 16 rồi 20. Phòng 12 chỉ có 20 chỗ. |
| Khoa học 102 của Mia | Phòng 9, độc lập với đổi phòng Toán. |
| Tài khoản `maths`, `science` | Lab quyền 6.2; đối chiếu T17, T22 trong log 6.4. |
| N42 | Yêu cầu đăng thông báo bị từ chối. Phân biệt lưu phòng, xem trước và đăng thông báo. Tình huống lưu rồi hiển thị ở 6.3 độc lập với ca bị từ chối. |
| Ca kiểm thử 6.4 | Mỗi ca khởi đầu ở Phòng 16 (Toán) và Phòng 9 (Khoa học). Không thay đổi lịch hiện hành 7.1. |

Cuối 6.4 lúc 8:55, Andy chưa nhận câu trả lời. Sang 7.1 máy chủ B trả Phòng 20 cho kỳ thi Toán 101 lúc 9 giờ.

## Module 7 · Hạ tầng trường (7.1–7.5)

- Máy chủ B phục vụ Phòng 20 lúc 8:55; Phòng 16 trong sơ đồ chỉ minh họa bản sao dữ liệu cũ. A123 là mã phiên giả định. Phân biệt Exam App và Photo Gallery.
- 7.2: mạng chặn Gallery trước CSDL; 8.1 là tình huống mô phỏng cấu hình khác, yêu cầu bị từ chối quyền đọc tại CSDL. Không suy đoán tuyến từ hai tình huống. Nêu rõ cấu hình cho phép các hành vi quan sát được.
- 7.3–7.4: phân biệt thông báo chia sẻ với đề thi riêng. Danh tính đọc lịch và Role Kubernetes `exam-reader` cùng tên là hai đối tượng khác nhau. Namespace `photos` của 7.4 tách khỏi `school` ở 7.5.
- 7.5: chỉ tiến trình cần bí mật nhận quyền phù hợp; dùng bí mật mô phỏng. Giữ đúng phạm vi cấu hình theo sơ đồ/lab.

## Module 8 · Điều tra và vận hành (8.1–8.5)

| Dữ kiện | Nghĩa và giới hạn |
| --- | --- |
| 02:00 | Mei nhận cảnh báo về Gallery. Cảnh báo không xác định thời điểm phát hiện lần ghi điểm, người chỉnh sửa hoặc quan hệ nhân quả. |
| 01:47 | Exam App ghi điểm Toán Andy từ 78 lên 87, thang 100. Đây là lần ghi đã quan sát; không đồng nhất với điểm bài tập thang 10 ở Module 5. |
| T17, T18, R9, T42 | T17 là tài khoản, T18 dấu vết đăng nhập, R9 nối các yêu cầu trong phiên, T42 theo lần ghi 01:47. Không suy ra người thực hiện từ tên tài khoản. |
| 18 học sinh | Đếm đối tượng riêng biệt, chưa đủ căn cứ kết luận 19. Tách lần ghi hợp lệ và nghi ngờ. |
| Khôi phục | Khôi phục 78 đã xác minh; giữ 68 đã duyệt (thay đổi hợp lệ của học sinh khác từ 64 thành 68). |
| Lab 8.1 | So sánh nghiêm ngặt: 150 vượt 149, không vượt 150. |
| Lab 8.5, INC-083 | Ngưỡng bao gồm giá trị bằng ở 18, 12, 5. So sánh đúng điều kiện và dữ liệu mẫu. |

Giữ cùng dữ liệu, mốc giờ, nhãn biểu đồ SVG, bộ lọc, thứ tự thao tác và nút reset cả bản web và offline. Chỉ kết luận điều bằng chứng hỗ trợ; phân biệt nghi ngờ, điều đã xác minh và điều cần điều tra thêm.

## Module 9 · Nền tảng AI

- Mei kiểm chứng lời trợ lý ở 8.5. Không quy kết Gallery sửa điểm. Robot là ký hiệu minh họa.
- 9.1–9.3 là mô phỏng độc lập với sự cố của Andy. Mỗi số đếm là số yêu cầu của Gallery bị từ chối trong một phút. A cảnh báo khi vượt 50, B dùng ngưỡng 8. Gallery thường có một đến hai lần. Cả hai xem cùng bản ghi 20 lần lúc 09:00.
- Hình Điều tra 9.1 so sánh 2, 20 và 51 yêu cầu bị từ chối trong một phút. Với đúng 50 lần, chỉ B báo. Giữ cách tìm ngưỡng của B cho 9.2.
- 9.2 có sáu phút dùng để học. 1, 2, 3 là ảnh vừa đổi quyền, 15, 20, 25 là lỗi yêu cầu đọc điểm thi đã tái hiện. Ba ngưỡng đặt trước 20, 1, 8 lần lượt đúng 4/6, 4/6, 6/6. Ngưỡng 20 bỏ sót 15 và 20. Ngưỡng 1 báo nhầm 2 và 3. Bản ghi mới 09:00 có 20 ảnh riêng tư, độc lập với thẻ 20 lần đọc điểm.
- 9.3 dùng lại mốc hơn 8 yêu cầu bị từ chối trong một phút. N1 kết hợp mốc này với ban đêm (00:00 đến trước 05:00), N2 với yêu cầu đọc điểm thi. N3 ban đầu cảnh báo khi ít nhất một nhánh trả lời có. Chỉ học từ lần báo nhầm đã xác minh riêng với 20 ảnh lúc 02:00. Trọng số từ N1 đến N3 về 0. Với 20 yêu cầu đọc điểm lúc 02:00, N2 vẫn kích hoạt cảnh báo. Làm lại khôi phục cả hai nhánh.
- Vector ở 9.3 và 10.3 theo thứ tự ban đêm, vượt 8, điểm thi. Với 20 yêu cầu, ảnh 09:00 cho [0, 1, 0] và điểm thi 02:00 cho [1, 1, 1]. N1 dùng trọng số 2 cho ban đêm và 1 cho vượt 8, ngưỡng 3 (độ lệch −3). Khi học, chỉ kết nối N1 đến N3 thay đổi.
- 9.4 dùng một câu hỏi về điểm Toán của Andy. Có nhật ký, câu trả lời mô phỏng nêu điểm tăng từ 78 lên 87. Không có nhật ký, trợ lý cho biết chưa đủ thông tin. Mỗi bước có thể gộp nhiều token.
- 9.4–9.5 quay về nhật ký Andy. Exam App ghi điểm Toán từ 78 lên 87 lúc 01:47. Các yêu cầu đọc của Gallery bị từ chối lúc 02:00. Không suy ra quan hệ nhân quả. Trợ lý và lựa chọn token đều là mô phỏng. Bài 9.5 chỉ giải thích ngắn gọn về Temperature trong mục Kỹ sư. Giảm Temperature không đảm bảo câu trả lời chính xác hơn.
- 10.1 (s101) giữ sự kiện 01:47 từ 9.5. A chỉ gửi câu hỏi, B tìm bản ghi theo quyền của Mei rồi gửi kèm cho cùng mô hình. Ứng dụng B hiển thị câu trả lời và liên kết về bản ghi gốc. Đây là hai phản hồi minh họa, không bảo đảm mô hình luôn trả lời đúng khi có dữ liệu.
- 10.2 (s102) dùng cùng câu hỏi và bản ghi 01:47. Nhà cung cấp nhận cả 78 và 87 trong yêu cầu mặc dù phản hồi chỉ nêu Exam App đã đổi điểm. Bản ghi rút gọn minh họa cách bỏ hai điểm số không cần thiết. Hai mẫu JSON trong Điều tra là giả định. Mục Kỹ sư có lệnh gọi DeepSeek thật nếu người đọc đã đặt khóa và tự chạy. Chỉ gửi câu hỏi và bản ghi giả lập rút gọn, không có 78 hoặc 87. Phản hồi minh họa nêu Exam App.
- 10.3 (s103) dùng “sửa điểm” để tìm “đổi điểm” lúc 01:47. Hai dòng mô phỏng còn lại ghi yêu cầu đọc điểm bị từ chối của Gallery lúc 02:00 và lần đăng nhập của Andy lúc 08:30. Tọa độ và thứ hạng chỉ để minh họa.

## Mốc thực hành V5.0.52

- Trang Cách học mỗi bài hướng dẫn mở Terminal trên macOS. 2.1 phân biệt địa chỉ máy, router và phép thử ping. 2.2 kiểm tra gateway và IP công cộng, 2.3 tra DNS, 2.4 xem chứng chỉ. Ví dụ thật dùng Harvard tách khỏi trường giả định. 2.7 thử HEAD với GitHub Pages, 2.8 dùng GET với Harvard Dataverse và hiển thị tiêu đề bằng `-i`, 2.9 quan sát tuyến tới Harvard. Giá trị mạng là mẫu.
- 3.3, 3.4 và 4.4 chỉ tạo tệp thực hành trong thư mục mới. 4.5 đối chiếu lời chào, chứng chỉ và thời điểm bắt tay hoàn tất. Giữ tên Andy khi mô tả máy khách trong sơ đồ.
- Bốn máy chủ mẫu ở 5.2, 5.3, 6.1, 6.2 là bốn lần chạy riêng trên `127.0.0.1:8765`. Dừng máy chủ trước, mở đúng phiên bản và dùng thư mục cookie mới. Máy chủ 5.2 kiểm tra phiên, 5.3 kiểm tra quyền sửa điểm, 6.1 kiểm tra phòng, 6.2 kiểm tra giáo viên phụ trách kỳ thi. Dữ liệu mẫu và phiên trong bộ nhớ được tạo lại. Không suy ra phiên còn hạn chỉ vì thấy lại cùng mã.
- 6.4 kiểm tra từng ca độc lập và đối chiếu bản ghi R3. 7.3 chỉ chia sẻ volume thông báo mẫu. Việc tải Alpine diễn ra trên máy chạy Docker, tách khỏi kết nối mạng của container. Giữ nguyên mốc sự cố và bằng chứng trong Module 8.

## Checklist khi cập nhật hồ sơ

1. Ghi rõ bài ID, mục đích thay đổi và bối cảnh, dữ kiện trước/sau.
2. Đối chiếu nội dung song ngữ, câu hỏi/đáp án, hình, alt, caption, Terminal, code và lab. Tách biệt quan sát thật, giả lập và lần reset.
3. Đối chiếu tổng quan, bài trước/sau, catalog và điều hướng. Khi thay chỉ mục, cập nhật tham chiếu theo chủ đề.
4. Cập nhật [EDITORIAL-DECISIONS.md](EDITORIAL-DECISIONS.md). Không thay rule chung nếu chỉ sửa trạng thái trong một ví dụ.
