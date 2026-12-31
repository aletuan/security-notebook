export const module1LearningPath = [
 {id:"s11", question:{en:"What are we protecting?",vi:"Chúng ta bảo vệ điều gì?"}, topic:{en:"Confidentiality, integrity and availability",vi:"Tính bí mật, toàn vẹn và sẵn sàng"}},
 {id:"s12", question:{en:"What could cause harm?",vi:"Điều gì có thể gây hại?"}, topic:{en:"Threats, vulnerabilities, exposure and risk",vi:"Mối đe dọa, lỗ hổng, mức độ phơi lộ và rủi ro"}},
 {id:"s13", question:{en:"How do we protect it?",vi:"Chúng ta bảo vệ bằng cách nào?"}, topic:{en:"Prevention, detection and recovery",vi:"Ngăn chặn, phát hiện và khôi phục"}},
 {id:"s14", question:{en:"What if one layer of protection fails?",vi:"Nếu một lớp bảo vệ thất bại thì sao?"}, topic:{en:"Defense in depth",vi:"Phòng thủ nhiều lớp"}},
 {id:"s15", question:{en:"Where should the system check?",vi:"Hệ thống cần kiểm tra ở đâu?"}, topic:{en:"Trust boundaries and server-side checks",vi:"Ranh giới tin cậy và kiểm tra phía máy chủ"}},
 {id:"s16", question:{en:"What should the system check?",vi:"Hệ thống cần kiểm tra những gì?"}, topic:{en:"Authentication, authorization and data validation",vi:"Xác thực, phân quyền và kiểm tra tính hợp lệ của dữ liệu"}},
] as const;
export const modules = [
 {n:1,en:'Security fundamentals',vi:'Nền tảng an ninh',lessons:module1LearningPath.map(({question})=>[question.en,question.vi])},
 {n:2,en:'Networking',vi:'Mạng máy tính',lessons:[
 ['IP addresses on a local network','Địa chỉ IP trong mạng nội bộ'],
 ['From a local network to the Internet','Từ mạng nội bộ ra Internet'],
 ['Domain names and DNS','Tên miền và DNS'],
 ['How websites protect messages','Website bảo vệ thông điệp thế nào'],
 ['Ports and services','Cổng và dịch vụ'],
 ['Two ways to deliver data (TCP and UDP)','Hai cách chuyển dữ liệu (TCP và UDP)'],
 ['HTTP requests and responses','Yêu cầu và phản hồi HTTP'],
 ['APIs and JSON','API và JSON'],
 ['Routing','Định tuyến'],
 ['Firewalls and network boundaries','Tường lửa và ranh giới mạng'],
 ['The network stack','Ngăn xếp mạng']]},
 {n:3,en:"Operating system security",vi:"An ninh hệ điều hành",lessons:[["Users and groups", "Người dùng và nhóm"], ["Processes and Memory Isolation", "Tiến trình và cô lập bộ nhớ"], ["File Permissions", "Quyền truy cập tệp"], ["How Scripts Run", "Script chạy như thế nào?"], ["Least Privilege and Patching", "Đặc quyền tối thiểu và vá lỗi"]]},
 {n:4,en:"Cryptography",vi:"Mật mã học",lessons:[["Encryption and shared keys", "Mã hóa và khóa bí mật dùng chung"], ["Public and private keys", "Khóa công khai và khóa riêng"], ["Hashes and data integrity", "Hàm băm và tính toàn vẹn dữ liệu"], ["Digital signatures and certificate trust", "Chữ ký số và độ tin cậy của chứng chỉ"], ["TLS handshake and key management", "Bắt tay TLS và quản lý khóa"]]},
 {n:5,en:"Identity and access",vi:"Danh tính và quyền truy cập",lessons:[["Sign-in and multifactor authentication", "Đăng nhập và xác thực đa yếu tố"], ["Sessions and cookies", "Phiên đăng nhập và cookie"], ["Roles and account permissions", "Vai trò và quyền của tài khoản"], ["Sharing access and signing in across apps (OAuth and OpenID Connect)", "Chia sẻ quyền truy cập và đăng nhập giữa các ứng dụng (OAuth và OpenID Connect)"]]},
 {n:6,en:"Application security",vi:"An ninh ứng dụng",lessons:[["Input validation and business rules", "Kiểm tra dữ liệu đầu vào và quy tắc nghiệp vụ"], ["Access checks for individual accounts", "Kiểm tra quyền truy cập cho từng tài khoản"], ["Injection and browser security", "Injection và an ninh trình duyệt"], ["Safe logging and security tests", "Ghi nhật ký an toàn và kiểm thử bảo mật"]]},
 {n:7,en:"Infrastructure and cloud",vi:"Hạ tầng và đám mây",lessons:[["System architecture", "Kiến trúc hệ thống"], ["Network segmentation and zero trust", "Phân đoạn mạng và Zero Trust"], ["Containers and isolation", "Container và sự cô lập"], ["Kubernetes permissions", "Quyền hạn trong Kubernetes"], ["Secrets and secure deployments", "Secrets và triển khai an toàn"]]},
 {n:8,en:'Security operations',vi:'Vận hành an toàn thông tin',lessons:[
 ['Logs, metrics and alerts','Nhật ký, chỉ số và cảnh báo'],
 ['Audit logs and traces','Nhật ký kiểm toán và truy vết'],
 ['Triage and investigation','Phân loại và điều tra'],
 ['Containment and recovery','Khoanh vùng và khôi phục'],
 ['Incident reviews and risk reduction','Rút kinh nghiệm và giảm rủi ro']]}
];
// Keep existing bookmarks for DNS through the network stack across both lesson splits.
const networkRoutes = ['s21','s21b','s22','s23','s24','s25','s26','s27','s28','s28b','s29'];
export const pages = [
 {id:'intro',en:'Introduction',vi:'Giới thiệu',module:0},
 {id:'guide',en:'How to use this notebook',vi:'Cách sử dụng notebook',module:0},
 ...modules.flatMap(m=>[
 {id:'overview'+m.n,en:'Module overview',vi:'Tổng quan',module:m.n},
 ...m.lessons.map(([en,vi],i)=>({id:m.n===2 ? networkRoutes[i] : 's'+m.n+(i+1),en,vi,module:m.n,number:m.n+'.'+(i+1)}))
 ])
];
