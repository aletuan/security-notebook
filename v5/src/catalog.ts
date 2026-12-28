export const modules = [
 {n:1,en:'Security fundamentals',vi:'Nền tảng an ninh',lessons:[
 ['Confidentiality, integrity and availability','Tính bí mật, toàn vẹn và sẵn sàng'],
 ['Threats, weaknesses, exposure and risk','Mối đe dọa, điểm yếu, phơi lộ và rủi ro'],
 ['Prevent, detect and recover','Ngăn chặn, phát hiện và khôi phục'],
 ['Defense in depth','Phòng thủ nhiều lớp'],
 ['Trust boundaries and server checks','Ranh giới tin cậy và kiểm tra máy chủ'],
 ['Authentication, authorization and safe errors','Xác thực, phân quyền và lỗi an toàn']]},
 {n:2,en:'Networking',vi:'Mạng máy tính',lessons:[
 ['Network addresses and the name directory','Địa chỉ mạng và DNS'],
 ['How websites protect messages','Website bảo vệ thông điệp thế nào'],
 ['Ports and services','Cổng và dịch vụ'],
 ['Two ways to deliver data (TCP and UDP)','Hai cách chuyển dữ liệu (TCP và UDP)'],
 ['HTTP requests and responses','Yêu cầu và phản hồi HTTP'],
 ['APIs and JSON','API và JSON'],
 ['Routing, firewalls and network boundaries','Định tuyến, tường lửa và ranh giới mạng'],
 ['The network stack','Ngăn xếp mạng']]},
 {n:8,en:'Security operations',vi:'Vận hành an toàn thông tin',lessons:[
 ['Logs, metrics and alerts','Nhật ký, chỉ số và cảnh báo'],
 ['Audit logs and traces','Nhật ký kiểm toán và truy vết'],
 ['Triage and investigation','Phân loại và điều tra'],
 ['Containment and recovery','Khoanh vùng và khôi phục'],
 ['Incident reviews and risk reduction','Rút kinh nghiệm và giảm rủi ro']]}
];
export const upcoming = [
 [3,'Operating system security','An ninh hệ điều hành'],[4,'Cryptography','Mật mã học'],
 [5,'Identity and access','Danh tính và quyền truy cập'],[6,'Application security','An ninh ứng dụng'],
 [7,'Infrastructure and cloud','Hạ tầng và đám mây']
];
export const pages = [
 {id:'intro',en:'Introduction',vi:'Giới thiệu',module:0},
 {id:'guide',en:'How to use this notebook',vi:'Cách sử dụng notebook',module:0},
 ...modules.flatMap(m=>[
 {id:'overview'+m.n,en:'Module overview',vi:'Tổng quan',module:m.n},
 ...m.lessons.map(([en,vi],i)=>({id:'s'+m.n+(i+1),en,vi,module:m.n,number:m.n+'.'+(i+1)}))
 ])
];
