# Security Notebook · Hướng dẫn làm việc hiện hành

Áp dụng cho toàn bộ V5, tiếng Việt và tiếng Anh. Phiên bản hướng dẫn V6.0.11 (2027-01-02).

Đọc file này trước khi thay đổi notebook. `src/catalog.ts` là nguồn xác định thứ tự và số bài hiện hành. [SCENARIOS.md](docs/SCENARIOS.md) ghi dữ kiện của các ví dụ. [EDITORIAL-DECISIONS.md](docs/EDITORIAL-DECISIONS.md) lưu lịch sử quyết định và lý do, gồm cả các quy tắc đã được thay thế. Khi có khác biệt, dùng yêu cầu mới nhất của người dùng, quy tắc hiện hành trong file này và danh mục bài đang chạy. Nếu dữ kiện giữa hai bản dịch hoặc giữa bài và hồ sơ không khớp, kiểm tra phạm vi tình huống rồi báo hoặc sửa có căn cứ.

## 1. Triết lý và đối tượng học

- Viết cho học sinh THCS, THPT, sinh viên và người mới học an ninh mạng. Giả định người học chưa quen mạng, hệ điều hành, Terminal hoặc lập trình. Dùng giọng rõ ràng, tôn trọng trí tò mò, không nói giọng dạy đời, hù dọa hay đổ lỗi.
- Cho người học hiểu tài sản cần bảo vệ, điều kiện có thể gây hại, cơ chế và giới hạn của biện pháp bảo vệ. Dạy cách suy luận từ bằng chứng, kể cả khi kết quả không như dự đoán.
- Mỗi nội dung giữ lại phải phục vụ việc học. Tránh lời dẫn “Bạn có thể bỏ qua phần này”, “Phần này không bắt buộc”, “This section is optional” hoặc cách diễn đạt tương tự về kiến thức. Nếu ý giải thích được bằng một hoặc hai câu, cân nhắc gộp vào ví dụ phù hợp. Dùng chỉ dẫn về thiết bị, quyền và lựa chọn riêng tư khi liên quan đến thực hành.
- Chia độ sâu theo mục đích. Khám phá ý chính cung cấp nền tảng, Điều tra giúp vận dụng, Kỹ sư làm rõ cơ chế và giới hạn. Không đòi học thuộc dữ liệu tham khảo. Giúp người học biết cách tra cứu và sử dụng.

## 2. Mục tiêu học tập và thứ tự kiến thức

- Trước khi viết hoặc sửa, xác định một vấn đề trọng tâm và 2–4 kết quả học tập có thể quan sát được (ví dụ giải thích, so sánh, dự đoán, xác định lỗi hoặc đọc kết quả). Đây là công cụ biên tập, không bắt buộc thêm một khối mục tiêu hoặc checkpoint vào giao diện.
- Xem tổng quan module, bài liên quan trước/sau và các điều kiện tiên quyết. Giải thích hoặc dẫn đến lần giải thích đầu tiên của thuật ngữ trước khi dùng. Nếu cần giới thiệu một cơ chế trước bài chuyên sâu, giới hạn mức chi tiết, nêu giả định và dẫn tới bài theo chủ đề hiện hành.
- Khi một khái niệm có nhiều cách biểu diễn, giải thích cách chuyển đổi trên cùng ví dụ trước khi dùng cách biểu diễn mới trong câu lệnh, bài tập hoặc output. Ví dụ 3.3: dạy r/w/x = 4/2/1, cộng trong từng nhóm, đọc ba chữ số theo chủ sở hữu/nhóm/người khác trước khi dùng chmod 640/777. Giữ màu nhất quán với ma trận quyền; không tính ký tự loại tệp vào mã quyền. Đối chiếu lệnh ký tự và số bằng kết quả thực hành. Áp dụng tương tự cho CIDR, bit, hex và mã trạng thái khi cần.
- Bắt đầu từ thiết bị, hành vi hoặc dữ liệu quen thuộc. Làm rõ đối tượng là gì, nằm ở đâu, ai quản lý và vì sao cần nó. Sau đó mới giải thích cách tìm, truyền, kiểm tra hoặc bảo vệ. Chỉ thêm kiến thức phục vụ mục tiêu hiện tại.
- Với Module 2, giới thiệu TLS qua mục đích (xác minh tên miền, bí mật, toàn vẹn) ở 2.4. Giải thích ngắn chứng chỉ và bằng chứng mới; dẫn tới 4.3–4.5 cho hàm băm, chữ ký số và cấu trúc lần bắt tay. Sơ đồ HTTPS qua TCP phải nêu nếu lược bỏ bước TCP; phân biệt bắt tay TCP với bắt tay TLS, không suy ra mọi HTTPS đều dùng TCP. Bài 2.5 nêu cổng theo giao thức vận chuyển trước khi giải thích khác biệt TCP/UDP ở 2.6; 2.11 ghép lại toàn bộ hành trình.
- Bài 2.1 giới thiệu địa chỉ IPv4, nguồn và đích, IP riêng, DHCP, mặt nạ mạng và ping nội bộ. Bài 2.2 phân biệt router và gateway, giải thích IP công cộng và NAT. Phần DNS ở 2.3; tra tuyến đến từng đích ở 2.9. Không mặc định cổng mặc định có đuôi .1 hoặc mọi kết nối đều dùng NAT.
- Với Module 3, ưu tiên danh tính của tiến trình và tài nguyên cần bảo vệ, sau đó mới đi sâu vào bảng trang, MMU, vùng nhớ và IPC. Phân biệt PID với UID, bộ nhớ riêng với tệp đã lưu; 3.1 giới thiệu kiểm tra quyền, 3.3 giải thích bộ quyền, 3.5 giải thích cách giới hạn tác động và sửa lỗ hổng.
- Với Module 4, theo notice.txt từ mã hóa, thiết lập khóa, băm, chữ ký đến TLS. Tách rõ nhiệm vụ của khóa mã hóa, giá trị thỏa thuận khóa, khóa ký và khóa xác minh; không suy ra tính hiện hành từ chữ ký hoặc TLS. Giữ các minh họa nâng cao trong phần Kỹ sư với tiêu đề tự mô tả; không mô tả chúng là kiến thức có thể bỏ qua.
- Với Module 5–6, phân biệt tài khoản, phiên, cookie, vai trò, quyền và đối tượng; OAuth cấp quyền, OIDC xác minh đăng nhập. Nêu đích và mục đích của từng token; không coi access token là ID token, không giả định curl mô phỏng mọi quy tắc cookie trình duyệt. Giữ ví dụ điểm thang 10 và đổi phòng thi độc lập; kiểm tra từng hành động/đối tượng, đầu vào, quy tắc nghiệp vụ trước khi lưu. Kiểm thử so sánh phản hồi, dữ liệu và log; phân biệt logic mô phỏng với kiểm thử HTTP/hệ thống thật.
- Khi bài thực hành có nhiều mục tiêu, tách dự đoán kết quả khỏi thao tác kiểm tra quyền/cơ chế. Với bản ghi Terminal nhiều trường, hướng dẫn đọc các trường cần cho câu hỏi chính trước, gom diễn giải chuyên sâu vào mục riêng; không thay đổi lệnh, output hoặc dữ kiện quan sát để đơn giản hóa.
- Kiểm tra quy tắc dọn lab (chỉ đúng thư mục tạm đã tạo, không động dữ liệu có sẵn) và cảnh báo trước lệnh liên lạc dịch vụ bên ngoài; dùng bản ghi để học mà không phải gửi yêu cầu.
- Ưu tiên một câu hỏi suy luận có giá trị dẫn đến một kết luận có thể kiểm tra. Phản hồi giải thích vì sao, điều kiện nào làm kết quả thay đổi và điều gì chưa thể kết luận.
- Trước khi thêm câu hỏi, xác định việc học sinh cần làm cụ thể, như dự đoán kết quả, áp dụng kiến thức, nhận ra ngộ nhận hoặc chọn cách xử lý từ bằng chứng. Nếu bỏ câu hỏi mà học sinh vẫn hiểu và thực hành được như cũ, hãy bỏ cả phần hỏi đáp lặp lại và giữ chi tiết riêng có trong lời giải ở nơi phù hợp.
- Sau thực hành, chỉ hỏi điều học sinh có thể suy ra từ kết quả hoặc dữ kiện đã cho. Khi mở lời giải, trả lời ngay rồi giải thích. Tránh hỏi lại câu mở bài ngay dưới tiêu đề hoặc dùng câu hỏi gợi nhớ chỉ để dẫn liên kết. Kiểm tra liên kết đến nội dung trong mục đóng, kể cả từ bài 2.5 và 2.9 tới sơ đồ 2.10 trên bản offline. Xem quyết định V5.0.42 trong [nhật ký biên tập](docs/EDITORIAL-DECISIONS.md).

- Từ V5.0.51, mỗi bài tập trung vào một câu hỏi chính. Với bài nền tảng, hướng tới khoảng 700–1.100 đơn vị tách bằng khoảng trắng trong bản Việt, tính cả phần đóng và caption, bỏ mã và đầu ra Terminal. Rà soát khi vượt 1.300. Hai hoặc ba Terminal thường đủ. Đây là gợi ý biên tập, không phải giới hạn cho bài lab. Không cắt kiến thức hoặc thêm chữ để đạt số lượng.
- Chỉ tách khi có hai mục tiêu học độc lập, mỗi mục tiêu có tình huống, bằng chứng và câu hỏi riêng. Giới thiệu thuật ngữ trước khi dùng. Mỗi hình phục vụ một mục tiêu. Giữ cặp thử nghiệm cần đối chiếu trong cùng bài.
- Số bài lấy theo thứ tự catalog. Giữ URL cũ theo chủ đề, dùng s21b cho 2.2, s22–s28 cho 2.3–2.9, s28b cho 2.10 và s29 cho 2.11. Sau khi tách, đối chiếu liên kết, menu song ngữ, chuyển bài, bản offline và kiểm thử. V5.0.52 có 45 bài, 55 trang mỗi ngôn ngữ và 111 trang tính cả gốc.

- Từ V5.0.52, khi bài dài, thử chuyển thực hành vào Điều tra và gộp giải thích trùng trước khi tách. Giữ API và JSON trong cùng ví dụ, cho đọc dữ liệu giả định trước khi dùng dịch vụ thật. Khi kiểm thử, phân biệt mã nguồn với bản ghi Terminal bằng cấu trúc HTML.
- 2.5 phân biệt cổng và dịch vụ, 2.9 chọn chặng tiếp theo, 2.10 quyết định cho phép kết nối. Chỉ đặt sơ đồ cơ sở dữ liệu ở 2.10. Duy trì liên kết cũ qua điểm dẫn ở s24/#school-records. Các bài khác dẫn thẳng tới s28b/#school-records. Không suy ra quyền sửa dữ liệu từ khả năng kết nối.

## 3. Cấu trúc bài và cách viết

- Trang Tổng quan của cả tám module dùng cùng thứ tự ở hai ngôn ngữ. Sau tên module, mở bằng một câu hỏi và tình huống cụ thể, đặt hình minh họa, giải thích ngắn khái niệm nền tảng rồi kết bằng một đoạn định hướng gắn với tình huống. Cho người học biết họ sẽ làm gì và tìm hiểu điều gì. Giữ các điều kiện cần thiết để hiểu đúng ví dụ.
- Dùng Mục lục để chọn bài và thẻ cuối trang để bắt đầu bài đầu tiên. Không lặp danh sách bài, số tham chiếu từng bài hay khối Lộ trình học riêng của V5.0.14. Khi sửa Tổng quan 3–7, đồng bộ các cặp tệp trong translation/ và kiểm tra bản dịch sau khi tạo lại. Xem quyết định V5.0.46 trong [nhật ký](docs/EDITORIAL-DECISIONS.md).

Từ V5.0.44, dùng nhãn Tình huống (Scenario) cho phần mở đầu luôn hiển thị. Không gọi phần này là Khám phá để tránh trùng với mục giải thích. Giữ bốn nhãn trên trang hướng dẫn khớp với các bài ở cả hai ngôn ngữ. Mỗi bài học có đúng ba mục mở rộng cùng cấp theo thứ tự Khám phá ý chính, Điều tra, Kỹ sư (Discover the main idea, Investigate, Engineer). Quy tắc này thay thế hướng dẫn linh hoạt về số mục cùng cấp. Trang tổng quan, giới thiệu và hướng dẫn học có cấu trúc riêng.

- Đặt tình huống, minh họa mở bài và câu hỏi dẫn trước ba mục. Chỉ câu nối sang bài sau và điều hướng được đứng sau. Khi đóng cả ba mục, không còn đoạn giảng, hình giải thích, lab hoặc lời giải xen giữa hay ở cuối.
- Mỗi mục thực hành trong Điều tra trả lời một câu hỏi. Đi từ quan sát đến giải thích, ưu tiên một Terminal cho mỗi mục. Khi cần so sánh, giữ các kết quả liên quan cạnh nhau. Dùng cùng một môi trường trong chuỗi thực hành. Đặt cách làm thay thế và chi tiết chuyên sâu trong Kỹ sư.
- Từ V5.0.51, chia thực hành macOS của V5.0.48 giữa 2.1 (IP và ping) và 2.2 (gateway và IP công cộng). Hướng dẫn ping theo dòng Router của Wi-Fi nhà. Giới thiệu cổng mặc định (default gateway) như vai trò của router khi không có tuyến cụ thể hơn. Dùng “số cổng” cho port của dịch vụ ở bài 2.5, giải thích định tuyến sâu hơn ở bài 2.9. Xem [nhật ký](docs/EDITORIAL-DECISIONS.md).
- Đặt hoạt động, Terminal và đối chiếu kết quả trong Điều tra khi phục vụ thực hành. Giữ các mục con trong phần liên quan. Đặt biểu đồ tương tác cùng điều khiển. Không thay đổi ID, dữ liệu và trạng thái khi đóng mở. Kiểm tra cả hai ngôn ngữ trên web và bản offline bằng `node migration-test.mjs` và `node test-81.mjs`. Kiểm tra liên kết đến nội dung trong mục đóng, kể cả từ bài 2.5 và 2.9 tới sơ đồ 2.10 trên bản offline. Xem quyết định V5.0.43 trong [nhật ký](docs/EDITORIAL-DECISIONS.md).

1. Tình huống / Scenario. Từ V5.0.45, sau tên bài, kể một tình huống ngắn với một nhiệm vụ, đưa hình cho người học quan sát, rồi kết thúc bằng đúng một câu hỏi suy luận trong khung vàng. Khung này nằm ngay trước mục mở rộng đầu tiên. Thu gọn ba mục khi mở bài bình thường. Vẫn mở mục đích khi theo liên kết sâu. Thường dùng 1–3 đoạn, khoảng 40–90 từ nếu đủ để hiểu, không kéo dài cho đủ số từ. Chỉ thêm tiêu đề phụ nếu có ý mới. Chuyển định nghĩa, câu hỏi phụ và kết quả sang mục mở rộng phù hợp.
2. Khám phá ý chính / Discover the main idea: giải thích bằng ngôn ngữ quen thuộc, gọi tên khái niệm và dùng hình nếu giúp hiểu.
3. Điều tra / Investigate: dự đoán hoặc quyết định rồi quan sát một hoạt động, ví dụ trên giấy, lab hay kết quả mẫu.
4. Kiểm tra suy luận / Check your reasoning: trả lời đúng câu hỏi, lý giải từ dữ liệu đã cung cấp và chỉ ra giới hạn.
5. Kỹ sư / Engineer: cơ chế kỹ thuật, trường hợp đối chứng hoặc ứng dụng thực tế. Chỉ thêm mục con khi có giá trị học tập độc lập.
6. Câu hỏi chuyển tiếp: dùng khi bài sau giải quyết vấn đề xuất hiện tự nhiên từ bài hiện tại.

Mỗi tiêu đề diễn đạt một ý, ưu tiên câu hỏi cho vấn đề cần tìm hiểu và động từ cho thao tác. Giữ nhãn chuẩn song ngữ; tránh ghép nhãn và câu hỏi bằng dấu giữa. Mỗi đoạn giải thích một ý, dùng câu ngắn và từ cụ thể. Đặt lời dẫn bằng chữ thường sau tiêu đề. Không lặp câu mở đầu dưới dạng heading hoặc khung ghi nhớ; chỉ nhấn từ khóa cần thiết. Tách bước theo số khi thứ tự quan trọng. Dấu giữa dùng ở số bài, thẻ điều hướng hoặc thời điểm bản ghi khi phù hợp.

### Nền tảng AI cho học sinh

- Viết cho học sinh THCS chưa học lập trình. Mỗi bài trả lời một câu hỏi bằng một tình huống, một hình gợi ý và tối đa ba ý chính. Giữ đúng bốn nhãn chung. Ưu tiên 2–3 hình, 1–2 thí nghiệm và bài đọc ngắn khoảng 5–8 phút.
- Mô tả hiện tượng trước khi đặt tên thuật ngữ. Chỉ giới thiệu thuật ngữ, nhân vật, mã và con số cần để giải thích tình huống. Học sinh phải kể lại được ý chính bằng lời của mình mà không cần nhớ tên tiếng Anh.
- Giữ ví dụ xuyên suốt. Ghi rõ mỗi con số thuộc tài khoản hoặc ứng dụng nào, thời gian, đơn vị, nguồn và trạng thái xác minh. Phân biệt bản ghi mới với mẫu huấn luyện dù cùng số đếm.
- Dùng hình và thao tác thay cho công thức khi chúng diễn đạt cùng ý. Module 9 không yêu cầu tính tay, thường giải thích bằng lời. Riêng 9.3 dùng vector ba dấu hiệu để nối với 10.3, mô phỏng phép tính của N1 và dành công thức tổng quát cho mục Kỹ sư (xem V6.2.5 thay đổi phạm vi V6.1.0). Kỹ sư giải thích cơ chế, giới hạn và liên hệ thực tế bằng lời. Giữ phép tính chính xác trong mô phỏng.
- Cho người học dự đoán trước, thay một yếu tố, quan sát rồi giải thích. Làm rõ khi nào máy học, khi nào chỉ dùng kết quả đã học. Có cách làm lại. Dùng nhãn hoặc ký hiệu cùng màu và kiểm tra hai ngôn ngữ trên web, màn hình hẹp và bản offline.
- Khi rút gọn hoặc gộp bài, kiểm tra câu hỏi chuyển tiếp, số bài hiển thị, menu, các URL đã chia sẻ và liên kết đổi ngôn ngữ. Giữ ghi chú về phạm vi của ví dụ và những điều chưa thể kết luận.

## 4. Ví dụ và hồ sơ tình huống

- Giải thích vừa đủ cho câu hỏi trọng tâm của bài. Chỉ đưa vào những đối tượng, số liệu và thuật ngữ cần cho việc suy luận. Nhắc ngắn kiến thức đã học và để bài kế tiếp giải thích cơ chế chuyên sâu của nó.
- Khi nhiều ví dụ cùng minh họa một nguyên lý, chọn ví dụ đơn giản nhất. Nếu hai đối tượng đã đủ để so sánh, chỉ thêm đối tượng thứ ba khi nó giúp người học rút ra một kết luận mới.

- Trước khi dùng tình huống để giải thích kiến thức mới, giới thiệu từng đối tượng, vai trò, mục đích và quan hệ giữa các thành phần. Khi có nhiều chương trình, nêu rõ chương trình nào thực hiện hành động, chương trình nào quan sát và ai quyết định bước tiếp theo.
- Với mỗi số liệu làm căn cứ suy luận, ghi rõ đơn vị, phạm vi, khoảng thời gian (nếu có) và nguồn gốc. Phân biệt số quan sát trong nhật ký, mức thường thấy, ngưỡng đặt trước, tham số học từ dữ liệu và giá trị giả định. Có thể ghi một lần cho cả nhóm số liệu chung bối cảnh.

- Trước khi viết, trả lời ai làm gì, với dữ liệu nào, người học cần dự đoán điều gì. Tái sử dụng nhân vật và nhiệm vụ trong [SCENARIOS.md](docs/SCENARIOS.md). Theo một tình huống từ mở bài đến câu hỏi, đáp án và cơ chế.
- Khi so sánh, giữ cố định các điều kiện trừ khác biệt muốn minh họa. Phân biệt các sự kiện độc lập, thời điểm, đơn vị, phạm vi quyền, phiên, tuyến mạng và trạng thái trước/sau. Dùng ví dụ khác khi giúp vận dụng khái niệm; giải thích ngắn về lý do chuyển bối cảnh.
- Ví von phải nêu được thành phần tương ứng và điểm giới hạn; quay về cơ chế thật. Phân biệt điều mà ứng dụng quyết định với hành vi giao thức.
- Phân biệt trường giả định, ví dụ công khai thật, địa chỉ dành cho tài liệu và lab cục bộ. Không gán dữ liệu học sinh hoặc sự cố giả định cho Harvard. Không tự sửa kết quả thật cho khớp truyện.
- Trước khi thay đổi dữ kiện, đối chiếu hai ngôn ngữ, bài liền kề, tổng quan, hình, alt, caption, code, kết quả mẫu và lab. Cập nhật hồ sơ tình huống trong cùng thay đổi nếu dữ kiện thay đổi; ghi lý do và phạm vi. Không gộp ngầm các lần reset lab.

## 5. Độ chính xác kỹ thuật và nguồn

- Kiểm chứng các khẳng định mới, dễ sai, phụ thuộc phiên bản hoặc có hệ quả về bảo mật bằng nguồn phù hợp: RFC/IETF cho giao thức, NIST cho hướng dẫn chuẩn, OWASP cho an ninh ứng dụng, IANA và RIR cho địa chỉ, tài liệu chính thức của hệ điều hành, Kubernetes và công cụ. Ghi phiên bản hoặc điều kiện khi cần; dùng liên kết nguồn cụ thể khi giúp người đọc kiểm chứng. Không tạo nguồn, trích dẫn hoặc kết quả kiểm thử giả.
- Phân biệt đặc tả, cấu hình thường gặp, lựa chọn của ứng dụng và giả định minh họa. Nêu rõ trường hợp đặc biệt nếu thiếu nó sẽ gây hiểu sai. Sơ đồ không nhất thiết biểu diễn mọi trường hoặc gói tin, nhưng phải đúng vai trò, thứ tự và giới hạn mô hình.
- Phân biệt định danh, xác thực, phân quyền và kiểm tra dữ liệu. Kết nối được/kiểm tra danh tính máy chủ không tự cấp quyền vào ứng dụng hay bảo đảm trang vô hại. TLS bảo vệ kết nối, không chứng minh dữ liệu hiện tại đúng hoặc mới nhất. Chữ ký số không phải mã hóa bằng khóa riêng; phân biệt chữ ký CA và bằng chứng của máy chủ. Log hoặc IP đơn lẻ không xác định thủ phạm.
- Đối chiếu đoạn code trích dẫn với mã thực hành hoàn chỉnh (kể cả dấu ngoặc, escape và f-string); nếu sửa snippet, kiểm tra ý nghĩa và mã đầy đủ cả hai ngôn ngữ. Với khối lệnh có ghi tệp, bảo vệ toàn bộ thao tác sau bước tạo/chuyển thư mục tạm để lỗi không ghi vào thư mục hiện tại.
- Với code và lab, kiểm tra bằng môi trường phù hợp khi có thể, xem lại từng lệnh, đầu vào, kết quả và giới hạn. Nếu không chạy được, mô tả rõ đó là kiểm tra tĩnh, kết quả giả lập hoặc mẫu đã ghi và nêu phần còn chưa xác minh. Không nói đã chạy trên Mac, Docker, Kubernetes hay website nếu chỉ kiểm tra source/CI.

## 6. Thực hành an toàn và đạo đức

- Chỉ kiểm thử tấn công, thay đổi cấu hình, quét, khai thác hoặc thử quyền trên môi trường thuộc quyền kiểm soát của người học hoặc được cho phép rõ ràng. Ưu tiên lab cục bộ, localhost, sandbox hoặc ví dụ có dữ liệu giả. Có thể tra cứu DNS, xem chứng chỉ và quan sát phản hồi HTTP thông thường của dịch vụ công khai theo phạm vi bài.
- Không dùng mật khẩu, token, khóa, cookie phiên, điểm, hồ sơ cá nhân thật trong ví dụ. Không yêu cầu học sinh chia sẻ IP công cộng hoặc ảnh Terminal chứa thông tin riêng. Nếu cần gọi dịch vụ bên ngoài, nói trước dịch vụ nhận thông tin gì và cách học qua mẫu mà không cần gửi yêu cầu. Không tự chạy lệnh bên ngoài trong giao diện.
- Giải thích tác động, điều kiện và thư mục/máy đích trước thao tác ghi, cài, đổi quyền, dùng bí mật hoặc triển khai dịch vụ. Chọn quyền tối thiểu. Nếu bị từ chối quyền, dừng và dùng cách quan sát đã hướng dẫn; không yêu cầu nâng quyền chỉ để chạy minh họa. Giữ hướng dẫn dừng, reset và dọn lab khi có thay đổi trạng thái. Tránh làm mất dữ liệu của người học.
- Nếu thiếu thiết bị/phần mềm, đưa kết quả mẫu và hướng dẫn cách đọc; không mô tả kiến thức là không quan trọng. Thực hành Terminal trong Module 2 dùng macOS; hướng dẫn đọc mẫu nếu thiếu thiết bị hoặc không muốn gửi yêu cầu. Các bài có điều kiện nền tảng riêng ghi rõ và kiểm tra tính tương thích.
- Với mỗi lỗ hổng được dạy, làm rõ điều kiện, hậu quả, cách phòng ngừa, phát hiện hoặc xử lý phù hợp với bài. Không suy ra người thực hiện từ một dấu vết; tôn trọng quyền riêng tư và phạm vi được cấp phép.

## 7. Ngôn ngữ và thuật ngữ

- Hai bản dùng cùng ID, mục tiêu, thứ tự nội dung, ý nghĩa, dữ kiện, giới hạn, lệnh và hành vi lab. Dịch theo ngữ cảnh; viết tiếng Việt tự nhiên, tiếng Anh rõ ràng. Không dịch định danh, tên tệp, lệnh, literal hay kết quả mẫu nếu việc đó làm đổi thao tác.
- Lần đầu giới thiệu, giải thích bằng từ quen thuộc rồi nêu thuật ngữ chính xác trong ngoặc khi hữu ích. Dùng nhất quán các cách gọi đã có; kiểm tra cả tiêu đề, mô tả ảnh, chú thích và menu. Một số cặp nền tảng:

| English | Tiếng Việt |
| --- | --- |
| Confidentiality, integrity, availability | Tính bí mật, toàn vẹn và sẵn sàng |
| Threat, vulnerability, exposure, risk | Mối đe dọa, lỗ hổng, mức độ phơi lộ, rủi ro |
| Authentication, authorization | Xác thực, phân quyền |
| Trust boundary, least privilege | Ranh giới tin cậy, quyền tối thiểu |
| IP address, default gateway | Địa chỉ IP, cổng mặc định |
| Domain name, certificate, digital signature | Tên miền, chứng chỉ, chữ ký số |
| Audit log, trace | Nhật ký kiểm toán, truy vết |

Giữ thuật ngữ cốt lõi trong cả hai bản. Khi sửa cách dịch, đối chiếu các bài liên quan; không thay chữ hàng loạt trong code, log, chú thích hoặc liên kết.

## 8. UI/UX và định dạng kỹ thuật

- Dùng ma trận quyền để so sánh các đối tượng và hành động. Với Unix, giữ nguyên 10 ký tự và phân nhóm loại tệp, chủ sở hữu, nhóm, người khác; chỉ gán một bộ quyền. Với RBAC, biểu diễn cả phạm vi quyền; dấu gạch nghĩa là quyền không được cấp từ vai trò đó, không phải lỗi. Có ký hiệu và nhãn ngoài màu, bảng phải đọc được trên mobile. Không lặp cả bảng thành nhiều đoạn văn.
- Giữ phong cách hiện hành và dùng component/CSS chung. Màu nền, nét, phông chữ, khoảng cách, kích thước, độ đậm cần có vai trò; giữ độ tương phản và khả năng đọc trên thiết bị nhỏ. Chỉ sửa trình bày khi không đổi phạm vi kiến thức đã duyệt.
- Tiêu đề điều hướng phải giúp người mới hiểu bài nói về việc gì và dễ tìm lại thuật ngữ. Ưu tiên một dòng, cho phép hai dòng khi cần giữ nghĩa. Tránh ghép cả lời diễn giải dài và danh sách viết tắt trong ngoặc. Giữ câu hỏi của Module 1. Dùng chung tên từ catalog cho menu và thẻ chuyển bài, giữ nguyên tiêu đề tình huống và thuật ngữ đầy đủ trong bài. Kiểm tra hai ngôn ngữ ở 320, 390 và 1280 px.
- Tiêu đề module 700, bài thường 400, nhãn và bài hiện tại 600 theo thiết kế menu. Một liên kết có `aria-current="page"`, nền mint #e1f4ec và không có vạch trái hay bóng; giữ focus-visible độc lập. Tách số bài và tên trong cùng liên kết; tên dài xuống dòng thẳng cột. Vùng nhấn tối thiểu 44px.
- Giữ tiêu đề, nút đóng mục lục trong vùng cuộn mobile; khi mở, cuộn đến bài hiện tại nếu đủ chỗ. Không giành lại vị trí khi người đọc đang duyệt module khác. Kiểm tra #map, menu offline, Tab, trạng thái mở lại, tiêu đề dài.
- Dùng `src/components/LessonFooter.astro` và thứ tự `src/catalog.ts`. Giữ một thẻ bài tiếp theo, điều hướng trước/mục lục/đầu trang. Cuối module dẫn tổng quan module sau, cuối khóa về mục lục. Không thêm liên kết hoặc câu tiếp trùng.
- Khi có câu hỏi chuyển tiếp, đặt `p.lesson-bridge` ngoài details ngay trước điều hướng hoặc cuối .migrated, với `span.bridge-question` cho câu hỏi chính. Lời dẫn ngắn, giữ tình huống, nét vàng mảnh, không thêm đường kẻ thừa. Không thêm câu hỏi vào bài đã kết thúc trọn ý.
- Khi sửa bài MDX dạng .migrated với details lồng nhau trên cùng dòng, giữ toàn bộ khối details (kể cả phần lồng) trên một dòng để tránh lỗi parser MDX; kiểm tra build thật, không chỉ HTML preview. Không thay xuống dòng bên trong literal code/Terminal.
- Dùng định dạng kỹ thuật tập trung trong `scripts/technical-text.mjs`, `scripts/project-paths.mjs`, `src/base.css`. Không thay chuỗi HTML diện rộng.

| Thành phần | Kiểu đang dùng |
| --- | --- |
| Tên miền, URL | Teal đậm trên mint. Giữ cổng, đường dẫn và dấu chấm nội bộ; dấu câu kết đoạn ở ngoài. |
| IP, cổng | Xanh đậm nền xanh nhạt. IPv4 giữ cùng dòng; URL dài và IPv6 được phép xuống dòng. Tránh nhận nhầm số tiền, ngày, mã HTTP, UID/GID thành cổng. |
| Giao thức | Kế thừa kiểu chữ xung quanh (.tech-protocol); chỉ nhấn có mục đích, không in đậm mọi lần xuất hiện. |
| Lệnh | Khung tối cho lệnh thực hành đứng riêng; giữ lệnh ngắn trong dòng nếu đang giải thích. |
| Phím tắt | Dùng kbd cho từng phím; giữ dấu cộng giữa phím. |
| Link | Chỉ gạch chân liên kết thật; giữ nguyên đích. Không biến tên miền giả định thành link. |

## 9. Diagram, caption, code và Terminal

- Ưu tiên hình minh họa tĩnh khi hình đã giải thích đầy đủ khái niệm. Chỉ xây dựng mô phỏng tương tác khi việc thay đổi một yếu tố giúp người học khám phá mối quan hệ khó thấy trên hình tĩnh. Mục Điều tra có thể dùng sơ đồ kèm một nhiệm vụ quan sát, câu hỏi suy luận và lời giải thích ngắn. Với sơ đồ tuần tự, nêu hướng đọc, phân biệt bên gửi và bên nhận, giữ nhãn ngắn và kiểm tra độ rõ trên màn hình hẹp.

- V5.0.58 dùng giới hạn chung trong src/base.css cho hình mở đầu (560 px), sơ đồ kỹ thuật (540 px) và hình bổ trợ (480 px). Giữ tỉ lệ, căn giữa và thu theo vùng nội dung. Bài 2.5 giữ hai cảnh nằm ngang trên cùng một hình, thay cách xếp dọc V5.0.57.

- Diagram ưu tiên vẽ tay đơn giản, nền ivory, nét teal đậm, mint và vàng nhạt, Caveat, biểu tượng nhất quán và nhãn ngắn. Sơ đồ kỹ thuật cần chính xác, giải thích một quan hệ hoặc cơ chế hữu ích, đặt cạnh đoạn liên quan. Dùng màu cùng ký hiệu/nhãn, không dựa vào riêng màu. Khóa công khai mint, khóa riêng vàng, chữ ký xanh lam theo hình TLS.
- Mỗi bài có một hình mở đầu trước câu hỏi. Thể hiện dữ kiện quan sát được, không lộ đáp án qua hình, nhãn hoặc alt. Đưa sơ đồ giải thích vào mục mở rộng, đặt lời giải thích và liên kết bên dưới hình. Tránh gắn số bài vào ảnh để có thể sắp xếp lại bài. Cùng hình cho hai bản khi phù hợp, alt và chú thích theo ngôn ngữ. Xem lại ở 320 và 390 px. Chạy migration-test.mjs để kiểm tra thứ tự hình và câu hỏi.
- Giữ asset chia sẻ khi phù hợp, alt theo ngôn ngữ và caption riêng. Chú thích giải thích cách đọc hoặc giới hạn, thường 1–2 câu; hình tự giải thích đủ có thể đứng riêng. Dùng figcaption ở cuối figure, căn trái, nghiêng, 14px, 400, line-height 1.5, #536B65, khoảng cách 8px và lề dưới figure 20px. Không lặp nhãn “Cửa sổ Terminal mẫu” hay dấu giữa.
- Với bài kiểm tra kết nối, dùng thiết bị của người học trên mạng nhà, nêu cách tìm địa chỉ cần thay và giới hạn số lần gửi. Phân biệt kết quả quan sát với kết luận có thể rút ra. Bài 2.1 dùng `ping -c 4` tới router Wi-Fi. Phản hồi chỉ xác nhận lượt trao đổi đó. Im lặng có thể do chính sách lọc. Ghi rõ khi trích kết quả và kiểm tra khớp lệnh, số liệu, hình và hai ngôn ngữ.
- Từ V5.0.49, hướng dẫn mở Terminal trên macOS, cách nhập lệnh và cách dừng lệnh nằm ở Cách học mỗi bài (How to use this notebook). Dẫn từ bài 2.1 tới mục này. Không lặp hướng dẫn mở ứng dụng ở từng bài. Vẫn nêu điều kiện thực hành, quyền riêng tư và cách đọc mẫu khi không chạy được.
- Với một thao tác, nêu mục tiêu, hiển thị lệnh đầy đủ một lần cùng kết quả trong Terminal, rồi giải thích trực tiếp bằng tên trường và giá trị. Không chia thành các bước mở, nhập, đọc hay thêm mục đóng mở chỉ để chỉ ra một dòng. Khi so sánh, nói rõ điều cần quan sát và giữ câu hỏi yêu cầu suy luận từ bằng chứng.
- Với lab có trạng thái, giữ thứ tự thao tác, vai trò cửa sổ, phạm vi sao chép, dấu kết thúc khối, điều kiện dừng và bước dọn tài nguyên. Giữ mã dài có thể thu gọn nếu kết quả mẫu vẫn đọc được riêng. Xem [quyết định V5.0.49](docs/EDITORIAL-DECISIONS.md).
- Trong ví dụ Terminal, bắt đầu bằng chính lệnh cần nhập. Bỏ dấu nhắc `% ` đầu dòng và lời dặn bỏ qua dấu nhắc. Giữ ký tự thuộc cú pháp, định dạng, URL và kết quả, chẳng hạn `printf '%s\n'`, `date +%s` và `%20`. Không thay hàng loạt mọi dấu phần trăm.
- Mọi cửa sổ Terminal mẫu dùng `<div class="terminal-bar">Terminal</div>` ngay trước `pre`. Ba chấm trang trí do CSS chung trong `src/base.css` tạo, không tương tác, không nằm trong nội dung sao chép. Chỉ đánh số bước trong tiêu đề. Không thêm thanh này cho khối mã nguồn độc lập.
- Đặt hướng dẫn lệnh trước Terminal. Dùng `figcaption.lab-step` chữ đứng ở đầu figure cho thao tác. Khi cần hai cửa sổ, giới thiệu vai trò Máy chủ / Máy khách (Server / Client) trên cùng máy, ghi vai trò ngoài thanh Terminal và chỉ rõ cửa sổ cần giữ mở, gửi lệnh hoặc dừng. Giữ đúng thứ tự các bước. Nêu rõ cần nhập gì, đọc dòng nào, kết quả có thể khác và cách xử lý lỗi. Không mặc định giao diện en0, địa chỉ gateway, phiên bản phần mềm hay kết quả DNS.
- Phân biệt mã nguồn với phiên Terminal chứa lệnh và đầu ra. Dùng Prism khi build để tô màu offline: `<pre><code class="language-bash syntax-dark">` và thẻ đóng đủ, syntax-light trên nền sáng. Chọn đúng ngôn ngữ bash, python, javascript, html, http, json hoặc yaml. Escape ký tự đúng, không tô span thủ công trong mã nguồn. PY trong heredoc chứa Python, END chứa Bash khi đúng với mẫu.
- Giữ màu theo vai trò đang dùng cho Terminal (lệnh vàng, IP xanh lá, gateway xanh dương), chữ/nhãn để phân biệt. Giữ nguyên lệnh, kết quả, khoảng trắng và xuống dòng khi chỉ sửa lời giải thích; bảo đảm bản sao chạy đúng và lệnh xuất hiện đầy đủ qua cuộn ngang trong khối. Nếu code thay đổi có chủ đích, cập nhật output, caption, bài kiểm tra liên quan và cả hai bản.
- Với sửa nội dung, kiểm tra sơ đồ có còn đúng dữ kiện, hướng mũi tên, cổng và vai trò. Sửa minh họa nếu cần và có trong phạm vi. Khi chỉ đổi hình hoặc style, đối chiếu nội dung nguyên bản; không sửa kết quả quan sát để khớp hình.

- Giới thiệu mối quan hệ và cách đọc trước cấu hình, output và dữ liệu thực hành: phạm vi lớn đến nhỏ (cluster/node/Pod/container), các trường YAML và đơn vị thời gian, danh tính/tài khoản/phiên/trace/span. Không đồng nhất mã tham chiếu với thông tin xác thực, tên Role với tài khoản cơ sở dữ liệu, hoặc quyền mạng với quyền dữ liệu. Khi hai phép so sánh khác nhau (ví dụ > và >=), chỉ rõ trường hợp bằng ngưỡng. Dùng bảng nhỏ hoặc sơ đồ HTML theo palette hiện hành nếu giúp đối chiếu; không lặp lại hình có sẵn.
- Với lab dài, gom thao tác theo mục tiêu học tập và giữ thứ tự phụ thuộc, điều kiện thiết bị, lệnh và output. Nếu chưa có môi trường, hướng dẫn đọc kết quả mẫu và kiểm chứng sau, không hạ thấp kiến thức. Phân biệt bước chặn khẩn cấp và lưu bằng chứng có thể diễn ra đồng thời; không buộc người học trì hoãn bảo vệ dữ liệu để hoàn thành sao chép. Tách tín hiệu, bằng chứng, giả thuyết và kết luận.

### Kiểm tra bài song ngữ và lab từ V5.0.50

Bổ sung cho quy tắc Terminal V5.0.49. Xem [quyết định V5.0.50](docs/EDITORIAL-DECISIONS.md) và [hồ sơ tình huống](docs/SCENARIOS.md).

- Giải thích thuật ngữ khi học sinh cần dùng lần đầu. Khi chuyển từ khái niệm tới lệnh, nói rõ điều cần quan sát và giới hạn của kết luận.
- Câu hỏi cần dẫn đến dự đoán, quan sát hoặc suy luận. Trả lời bằng bằng chứng cụ thể, tránh giả định học sinh đã trả lời theo một cách nhất định.
- Viết alt, caption và hướng dẫn đọc theo ngôn ngữ trang, đúng chủ thể và dữ kiện trong hình. Giữ tên trường, mã trạng thái và nhãn kỹ thuật khi cần đối chiếu.
- Mở cổng thành công trước khi báo sẵn sàng. Kiểm thử cả khi cổng bận. Chỉ dừng dịch vụ lab do người học mở.
- Khi tạo hoặc vào thư mục lab thất bại, cả khối dán phải dừng trước khi ghi. Nếu dùng exit, báo trước tác động và yêu cầu tab mới riêng. Thử cả lỗi mktemp và cd. Không xóa theo đường dẫn chưa xác nhận.
- Nêu trạng thái ban đầu, dữ liệu được đặt lại, điều kiện tiếp tục và cách dừng hoặc dọn dẹp. Trước lệnh liên hệ dịch vụ ngoài, giải thích dữ liệu gửi đi và cách đọc kết quả mẫu. So sánh hai bản ngôn ngữ và thử lại từ đầu.

## 10. Checklist kiểm tra chất lượng

Trước khi bàn giao, chọn kiểm tra theo phạm vi. Ghi kết quả và giới hạn đã biết.

- [ ] Mục tiêu rõ, thuật ngữ có giải thích, câu hỏi và đáp án nhất quán, chưa đưa chi tiết không cần thiết vào bài trước.
- [ ] Dữ kiện và mức chắc chắn chính xác, nguồn phù hợp khi cần, ví dụ giả định/quan sát/lab được phân biệt, quy tắc an toàn đầy đủ.
- [ ] Tiếng Việt và tiếng Anh tương đương về kiến thức, code, hành vi, alt, caption và liên kết; đối chiếu bài liền kề, hồ sơ tình huống và số bài trong catalog.
- [ ] Thay đổi hình, văn bản, CSS, code và tương tác đúng phạm vi; phần ngoài phạm vi không thay đổi. Đối chiếu asset, khối code, điều hướng, heading, chi tiết mở rộng và trạng thái lab.
- [ ] Kiểm tra mobile 320/390px và desktop 1280px khi thay UI, cả hai ngôn ngữ, bàn phím và bản offline. Kiểm tra chữ dài, ảnh không cắt, cuộn ngang trong Terminal, contrast, focus và điều hướng. Nếu không có thiết bị iPhone/Safari thật, báo rõ.
- [ ] Kiểm tra build và CI, danh mục đường dẫn, fragment, hình, route, lab và offline. Nếu thay cấu trúc, cập nhật chỉ mục, bài tham chiếu, số trang dự kiến, thẻ chuyển tiếp và giữ tương thích liên kết trong phạm vi có thể. Mốc V5.0.35 có 43 bài, 53 trang mỗi ngôn ngữ, 107 trang gồm gốc; suy số từ catalog khi đổi cấu trúc.
- [ ] Đối với lab, kiểm tra điều kiện, lệnh và đầu ra; đánh dấu phần chỉ kiểm tra tĩnh hay chưa chạy được thực tế.

### Các lệnh kiểm tra

Chạy từ thư mục v5 với Node 24, sau khi có phụ thuộc (`npm ci`).

- `npm run build`, `python3 scripts/check-pages.py dist ''`, `python3 offline.py`.
- `node scripts/test-editorial.mjs`, `node scripts/test-technical-text.mjs` kiểm tra biên tập và định dạng. Hai lệnh này chưa được gọi trực tiếp trong workflow V5.0.35; chạy khi phạm vi liên quan và báo kết quả riêng. Có thể dùng dist bản trước để đối chiếu khi chỉ đổi UI; nếu chủ đích đổi kiến thức, heading hoặc số mục, so sánh các phần cần giữ nguyên thay cho yêu cầu toàn bộ HTML trùng.
- `npm run build:pages`, giữ V4 và LICENSE trong artifact theo README, rồi `npm run test:pages`. Chạy `node scripts/test-syntax.mjs dist-pages` nếu cần kiểm tra riêng tô màu cú pháp.
- Chạy các kiểm tra phù hợp với máy chủ cục bộ cổng 8085, base path đúng, ví dụ `node migration-test.mjs`, `node migration-offline-test.mjs`, `node scripts/smoke-pages.mjs`, `node test-81.mjs`, `node test-prompts.mjs`, `node ui-qa.mjs`, các test theo bài đã sửa. Xem README và workflow để đặt đúng base, viewport và file offline.
- Không coi CI xanh là bằng chứng cho việc đã chạy mọi kiểm tra biên tập, kiểm chứng kỹ thuật, thiết bị thật hay deploy. Nếu test hỏng do quy tắc lỗi thời, xác định nguyên nhân; sửa test để phản ánh quyết định hiện hành, không bỏ qua lỗi có thật.

## 11. Version, lịch sử và phát hành

- Bản yêu cầu review chỉ đọc và đề xuất. Khi được duyệt thực hiện, thay đúng phạm vi. Nếu được yêu cầu preview, gửi preview và chờ duyệt trước thao tác commit/push. Dùng user request và workflow đã thống nhất để phân biệt review, cập nhật, push và deploy.
- Lưu quyết định mới có ngày, phiên bản, phạm vi, quyết định, lý do và cách kiểm tra tại [EDITORIAL-DECISIONS.md](docs/EDITORIAL-DECISIONS.md). Nếu đổi quy tắc hiện hành, sửa file này và dẫn quyết định cũ được thay thế; không dồn mọi lịch sử vào AGENTS.md. Phân biệt đề xuất, thay đổi đã triển khai và chưa kiểm chứng.
- Khi phát hành phiên bản, cập nhật version metadata, tên offline artifact và test tham chiếu có liên quan. Giữ lịch sử phiên bản và số bài ở các ghi chú cũ. Khi đẩy lên main, xác minh commit, nhánh và kết quả CI; nếu HEAD thay đổi, đối chiếu lại trước khi đẩy. Không ghi đè thay đổi ngoài phạm vi.
- Workflow `Notebook CI and Pages` chạy CI khi push/PR. Triển khai GitHub Pages là workflow_dispatch thủ công trên main, chỉ khi được duyệt, Deploy=true, Legacy=false trừ rollback đã duyệt. Giữ V4 và LICENSE, base /security-notebook. Chỉ xác nhận deploy khi job deploy thành công cho đúng commit; kiểm tra bản tiếng Việt và Anh tại URL thật cùng nội dung/asset thay đổi. Không sửa cấu hình Pages để bỏ qua bước duyệt.
