(()=>{
const id=x=>document.getElementById(x),plan=id('plan84'),steps=[...plan.querySelectorAll('[data-step]')],note=plan.querySelector('output'),names=steps.map(x=>x.textContent),order=[];
for(const b of [...steps,id('again84')])b.style.cssText='display:block;width:100%;font:inherit;text-align:left;border:1px solid #33766b;background:white;color:#12453f;border-radius:10px;padding:10px;margin:7px 0;white-space:normal';
steps.forEach((b,i)=>b.onclick=()=>{
if(b.disabled)return;
order.push(+b.dataset.step);b.disabled=true;b.style.background='#ffeaba';b.textContent=order.length+' · '+names[i];
note.textContent=order.length<5?'Choose the next action.':order.slice(0,2).some(n=>n>1)?'Start containment and evidence capture first. Try again.':order[2]!==2?'Confirm scope and secure access before repair.':order[3]!==3?'Repair verified errors before reopening.':'Good sequence. Verify both the restored mark and the approved correction.';
});
id('again84').onclick=()=>{order.length=0;steps.forEach((b,i)=>{b.textContent=names[i];b.disabled=false;b.style.background='white'});note.textContent='Choose the first action.'};
})();
