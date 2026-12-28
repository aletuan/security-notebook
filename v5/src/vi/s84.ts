(()=>{
const id=x=>document.getElementById(x),plan=id('plan84'),steps=[...plan.querySelectorAll('[data-step]')],note=plan.querySelector('output'),names=steps.map(x=>x.textContent),order=[];
for(const b of [...steps,id('again84')])b.style.cssText='display:block;width:100%;font:inherit;text-align:left;border:1px solid #33766b;background:white;color:#12453f;border-radius:10px;padding:10px;margin:7px 0;white-space:normal';
steps.forEach((b,i)=>b.onclick=()=>{
if(b.disabled)return;
order.push(+b.dataset.step);b.disabled=true;b.style.background='#ffeaba';b.textContent=order.length+' · '+names[i];
note.textContent=order.length<5?'Chọn hành động tiếp theo.':order.slice(0,2).some(n=>n>1)?'Cần khoanh vùng và giữ bằng chứng trước. Hãy thử lại.':order[2]!==2?'Xác định phạm vi và bảo vệ quyền truy cập trước khi sửa.':order[3]!==3?'Sửa lỗi đã xác minh trước khi mở lại.':'Đúng thứ tự. Hãy kiểm tra cả điểm đã khôi phục và điểm được duyệt.';
});
id('again84').onclick=()=>{order.length=0;steps.forEach((b,i)=>{b.textContent=names[i];b.disabled=false;b.style.background='white'});note.textContent='Chọn hành động đầu tiên.'};
})();
