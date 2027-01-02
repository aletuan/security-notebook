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
 ['Protecting connections with HTTPS','Bảo vệ kết nối với HTTPS'],
 ['Ports and services','Cổng và dịch vụ'],
 ['Sending data with TCP and UDP','Truyền dữ liệu với TCP và UDP'],
 ['HTTP requests and responses','Yêu cầu và phản hồi HTTP'],
 ['APIs and JSON','API và JSON'],
 ['Routing','Định tuyến'],
 ['Firewalls and network boundaries','Tường lửa và ranh giới mạng'],
 ['The network stack','Ngăn xếp mạng']]},
 {n:3,en:"Operating system security",vi:"An ninh hệ điều hành",lessons:[["Users and groups", "Người dùng và nhóm"], ["Processes and Memory Isolation", "Tiến trình và cô lập bộ nhớ"], ["File Permissions", "Quyền truy cập tệp"], ["How Scripts Run", "Script chạy như thế nào?"], ["Least privilege and patching", "Quyền tối thiểu và vá lỗi"]]},
 {n:4,en:"Cryptography",vi:"Mật mã học",lessons:[["Encryption with shared keys", "Mã hóa với khóa dùng chung"], ["Public and private keys", "Khóa công khai và khóa riêng"], ["Hashes and data integrity", "Hàm băm và tính toàn vẹn"], ["Digital signatures and certificates", "Chữ ký số và chứng chỉ"], ["TLS handshake and key management", "Bắt tay TLS và quản lý khóa"]]},
 {n:5,en:"Identity and access",vi:"Danh tính và quyền truy cập",lessons:[["Sign-in and multifactor authentication", "Đăng nhập và xác thực đa yếu tố"], ["Sessions and cookies", "Phiên đăng nhập và cookie"], ["Roles and account permissions", "Vai trò và quyền của tài khoản"], ["Sharing access and signing in across apps", "Chia sẻ quyền và đăng nhập liên ứng dụng"]]},
 {n:6,en:"Application security",vi:"An ninh ứng dụng",lessons:[["Input validation and business rules", "Kiểm tra đầu vào và quy tắc nghiệp vụ"], ["Per-account access checks", "Kiểm tra quyền truy cập từng tài khoản"], ["Injection and browser security", "Injection và an ninh trình duyệt"], ["Logging and security testing", "Ghi nhật ký và kiểm thử bảo mật"]]},
 {n:7,en:"Infrastructure and cloud",vi:"Hạ tầng và đám mây",lessons:[["System architecture", "Kiến trúc hệ thống"], ["Network segmentation and zero trust", "Phân đoạn mạng và Zero Trust"], ["Containers and isolation", "Container và sự cô lập"], ["Kubernetes permissions", "Quyền hạn trong Kubernetes"], ["Secrets and secure deployments", "Secrets và triển khai an toàn"]]},
 {n:8,en:'Security operations',vi:'Vận hành an toàn thông tin',lessons:[
 ['Logs, metrics and alerts','Nhật ký, chỉ số và cảnh báo'],
 ['Audit logs and traces','Nhật ký kiểm toán và truy vết'],
 ['Triage and investigation','Phân loại và điều tra'],
 ['Containment and recovery','Khoanh vùng và khôi phục'],
 ['Incident reviews and risk reduction','Rút kinh nghiệm và giảm rủi ro']]},
 {n:9,en:'AI foundations',vi:'Nền tảng AI',lessons:[
  ['What is AI?', 'AI là gì?'],
  ['How do computers learn?', 'Máy tính học như thế nào?'],
  ['How do neural networks work?', 'Mạng nơ-ron hoạt động như thế nào?'],
  ['How does AI generate an answer?', 'AI tạo ra câu trả lời như thế nào?'],
  ['Why does AI get things wrong?', 'Vì sao AI trả lời sai?']]},
 {n:10,en:'AI applications',vi:'Ứng dụng AI',lessons:[
  ['From chatbots to AI apps', 'Từ chatbot đến ứng dụng AI'],
  ['Model providers and APIs', 'Nhà cung cấp mô hình và API'],
  ['Embeddings and semantic search', 'Vector và tìm kiếm theo nghĩa']]}
];
// Keep existing bookmarks for DNS through the network stack across both lesson splits.
const networkRoutes = ['s21','s21b','s22','s23','s24','s25','s26','s27','s28','s28b','s29'];
// Retain the original bookmarks for language models and evidence checks.
const aiRoutes = ["s91","s92","s93","s96","s98"];
export const pages = [
 {id:'intro',en:'Introduction',vi:'Giới thiệu',module:0},
 {id:'guide',en:'How to use this notebook',vi:'Cách sử dụng notebook',module:0},
 ...modules.flatMap(m=>[
 {id:'overview'+m.n,en:'Module overview',vi:'Tổng quan',module:m.n},
 ...m.lessons.map(([en,vi],i)=>({id:m.n===2 ? networkRoutes[i] : m.n===9 ? aiRoutes[i] : 's'+m.n+(i+1),en,vi,module:m.n,number:m.n+'.'+(i+1)}))
 ])
];

// Menu only. Keep unpublished titles out of routes and previous/next navigation.
export const plannedModules = [
 {n:9,en:'AI foundations',vi:'Nền tảng AI',lessons:[]},
 {n:10,en:'AI applications',vi:'Ứng dụng AI',lessons:[
  ['Retrieval-augmented generation (RAG)', 'Trả lời dựa trên tài liệu (RAG)'],
  ['AI memory', 'Bộ nhớ của AI']
 ]},
 {n:11,en:'AI agents',vi:'Tác nhân AI',lessons:[
  ['What is an AI agent?', 'Tác nhân AI là gì?'],
  ['Tools and function calling', 'Công cụ và cách gọi hàm'],
  ['Connecting tools with MCP', 'Kết nối công cụ qua MCP'],
  ['Planning and the agent loop', 'Lập kế hoạch và vòng lặp hành động'],
  ['Human oversight and approval', 'Giám sát và phê duyệt của con người']
 ]},
 {n:12,en:'AI security',vi:'An ninh AI',lessons:[
  ['Trust boundaries in AI', 'Ranh giới tin cậy trong AI'],
  ['Prompt injection', 'Chèn chỉ dẫn vào dữ liệu'],
  ['Sensitive data exposure', 'Rò rỉ dữ liệu nhạy cảm'],
  ['Data poisoning and RAG security', 'Đầu độc dữ liệu và bảo vệ RAG'],
  ['Safe output handling', 'Xử lý đầu ra an toàn'],
  ['Agent permissions and MCP security', 'Quyền của tác nhân và bảo mật MCP'],
  ['Monitoring and audit logs', 'Giám sát và nhật ký kiểm toán'],
  ['Designing a safe AI assistant', 'Thiết kế trợ lý AI an toàn']
 ]}
] as const;
