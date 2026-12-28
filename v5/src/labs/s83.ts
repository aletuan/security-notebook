(()=>{
const buttons=[...document.querySelectorAll('#rank83 button[data-case]')],result=document.getElementById('result83'),reset=document.getElementById('reset83');
const labels=buttons.map(b=>b.textContent),order=[];
for(const b of [...buttons,reset])b.style.cssText='font:inherit;color:#12453f;background:white;border:1px solid #33766b;border-radius:10px;text-align:left;padding:11px;cursor:pointer;white-space:normal;overflow-wrap:anywhere';
buttons.forEach((b,i)=>b.onclick=()=>{
 if(b.disabled)return;
 order.push(b.dataset.case);b.disabled=true;b.style.background='#ffefb9';b.textContent=order.length+' · '+labels[i];
 result.textContent=order.length<3?'Choose priority '+(order.length+1)+'.':order[0]!=='edits'?'Reconsider the first choice. Which actions have already changed official records and are still succeeding?':order[1]==='gallery'?'You prioritized ongoing changes, then repeated attempts to reach sensitive records. What would make the login failures more urgent?':'You prioritized the ongoing changes. What extra evidence would put one student’s failed sign-ins ahead of Gallery’s repeated attempts?';
});
reset.onclick=()=>{order.length=0;buttons.forEach((b,i)=>{b.disabled=false;b.style.background='white';b.textContent=labels[i]});result.textContent='Choose your first priority.'};
})();
