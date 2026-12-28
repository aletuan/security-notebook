(()=>{
const buttons=[...document.querySelectorAll('#rank83 button[data-case]')],result=document.getElementById('result83'),reset=document.getElementById('reset83');
const labels=buttons.map(b=>b.textContent),order=[];
for(const b of [...buttons,reset])b.style.cssText='font:inherit;color:#12453f;background:white;border:1px solid #33766b;border-radius:10px;text-align:left;padding:11px;cursor:pointer;white-space:normal;overflow-wrap:anywhere';
buttons.forEach((b,i)=>b.onclick=()=>{
 if(b.disabled)return;
 order.push(b.dataset.case);b.disabled=true;b.style.background='#ffefb9';b.textContent=order.length+' · '+labels[i];
 result.textContent=order.length<3?'Chọn ưu tiên thứ '+(order.length+1)+'.':order[0]!=='edits'?'Hãy xem lại lựa chọn đầu tiên. Thao tác nào đã đổi hồ sơ và vẫn đang tiếp diễn?':order[1]==='gallery'?'Bạn ưu tiên điểm đang bị sửa rồi đến các lần thử đọc dữ liệu nhạy cảm. Điều gì sẽ khiến lỗi đăng nhập khẩn cấp hơn?':'Bạn đã ưu tiên các lần sửa đang tiếp diễn. Bằng chứng nào khiến lỗi đăng nhập của một học sinh cần được xử lý trước Gallery?';
});
reset.onclick=()=>{order.length=0;buttons.forEach((b,i)=>{b.disabled=false;b.style.background='white';b.textContent=labels[i]});result.textContent='Chọn việc ưu tiên đầu tiên.'};
})();
